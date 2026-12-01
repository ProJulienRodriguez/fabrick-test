import type { QueryResultRow } from 'pg';
import { BusinessError } from '../../../../core/errors/business-error';
import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import {
  ApurementSv8Port,
  ContexteTransfertPort,
  ProduitsDisponiblesPort,
  type CritereProduitsDisponibles,
  type ProduitDisponible,
} from '../../application/ports/contexte-transfert.port';
import { produitsDisponibles, type ApportLu, type ProduitLu, type TransfertLu } from '../../domain/rules/produits-disponibles';

async function lire<R extends QueryResultRow>(sql: string, params: unknown[], table: string): Promise<R[]> {
  try {
    return (await executant().query<R>(sql, params)).rows;
  } catch (erreur) {
    throw refusDeLaBase(erreur, 'ecriture', table);
  }
}

/**
 * Contexte sur la base : OPERATIONS_ENTETES lue (lot propriétaire des opérations, DEC-32 ; lecture permise, DEC-04).
 * À reprendre : Module_Actif(nModule_Production) — Composant_Securite.S__Option sans sources (DEC-11) et aucun port
 * « modules actifs » au socle. Doublure provisoire : module production inactif, donc Transfert_Avec_Relogement_Prod()
 * faux (comportement d'une licence sans module production), jusqu'à la réponse du lead back.
 */
export class ContexteTransfertSurBase extends ContexteTransfertPort {
  async moduleProductionActif(): Promise<boolean> {
    return false;
  }

  async aaaammOperation(idOperation: number): Promise<string | undefined> {
    const lignes = await lire<{ AAAAMM: string | null }>(
      'SELECT "AAAAMM" FROM "OPERATIONS_ENTETES" WHERE "IDOPERATIONS_ENTETES" = $1 LIMIT 1',
      [idOperation],
      'OPERATIONS_ENTETES',
    );
    return lignes.length === 0 ? undefined : (lignes[0].AAAAMM ?? '');
  }

  async typeMLVProduit(idProduit: number): Promise<string> {
    const lignes = await lire<{ TypeMLV: string | null }>(
      'SELECT "TypeMLV" FROM "PRODUITS" WHERE "IDPRODUITS" = $1 LIMIT 1',
      [idProduit],
      'PRODUITS',
    );
    return lignes[0]?.TypeMLV ?? '';
  }
}

/** Contexte en mémoire : démarrage sans base et tests (module actif, mois des opérations, types de produit fournis). */
export class ContexteTransfertEnMemoire extends ContexteTransfertPort {
  constructor(
    private readonly productionActive = false,
    private readonly operations: ReadonlyMap<number, string> = new Map(),
    private readonly typesProduits: ReadonlyMap<number, string> = new Map(),
  ) {
    super();
  }

  async moduleProductionActif(): Promise<boolean> {
    return this.productionActive;
  }

  async aaaammOperation(idOperation: number): Promise<string | undefined> {
    return this.operations.get(idOperation);
  }

  async typeMLVProduit(idProduit: number): Promise<string> {
    return this.typesProduits.get(idProduit) ?? '';
  }
}

/**
 * Produits disponibles « inconnus » (tests du cas où la requête ne répond pas) : les feux « Produit non autorisé… »,
 * « Le poids saisi est supérieur… » et « Le volume saisi est supérieur… » ne s'allument pas. Plus câblé dans le module :
 * remplacé par la reconstitution de REQ_ProduitsPoidsVolumeDispo (décision du registre L1).
 */
export class ProduitsDisponiblesInconnus extends ProduitsDisponiblesPort {
  async lister(): Promise<ProduitDisponible[] | undefined> {
    return undefined;
  }
}

/** Produits disponibles en mémoire (tests) : lignes fournies, filtrées sur le produit demandé. */
export class ProduitsDisponiblesEnMemoire extends ProduitsDisponiblesPort {
  readonly criteres: CritereProduitsDisponibles[] = [];

  constructor(private readonly lignes: readonly ProduitDisponible[] = []) {
    super();
  }

  async lister(critere: CritereProduitsDisponibles): Promise<ProduitDisponible[] | undefined> {
    this.criteres.push(critere);
    return this.lignes.filter((l) => critere.idProduit === undefined || l.IDPRODUITS === critere.idProduit);
  }
}

/**
 * REQ_ProduitsPoidsVolumeDispo sur la base, reconstituée (décision du registre L1, déduction ; règle de calcul dans
 * domain/rules/produits-disponibles.ts, que ce SQL reproduit) : APPORTS et PRODUITS lus (DEC-04), APPORT_TRANSFERT du lot.
 * Campagne : P_CAMPAGNE, à défaut Variables.nCampagneEnCours = SOCIETE.CampagneEnCours de la première société
 * (procedures-5.md l. 1185-1188) ; aucune société → pas de filtre sur la campagne (déduction).
 */
export class ProduitsDisponiblesSurBase extends ProduitsDisponiblesPort {
  async lister(critere: CritereProduitsDisponibles): Promise<ProduitDisponible[]> {
    const campagne = critere.campagne ?? (await this.campagneEnCours());
    const lignes = await lire<ProduitDisponible>(
      `WITH apporte AS (
         SELECT "IDPRODUITS", SUM(COALESCE("POIDSNET", 0)) AS poids, SUM(COALESCE("VOLUME", 0)) AS volume
         FROM "APPORTS"
         WHERE ($1::integer IS NULL OR "CAMPAGNE" = $1) AND "IDAPPORT_TYPE" = $2 AND "IDSITES_DISTILLERIES" = $3
           AND ($5::bigint IS NULL OR "IDPRODUITS" = $5)
         GROUP BY "IDPRODUITS"),
       transfere AS (
         SELECT "IDPRODUITS", SUM(COALESCE("POIDSNET", 0)) AS poids, SUM(COALESCE("VOLUME", 0)) AS volume
         FROM "APPORT_TRANSFERT"
         WHERE ($1::integer IS NULL OR "CAMPAGNE" = $1) AND "IDAPPORT_TYPE" = $2 AND "IDSITES_DISTILLERIES_ORIGINE" = $3
           AND ($4::bigint IS NULL OR "IDAPPORT_TRANSFERT" <> $4) AND ($5::bigint IS NULL OR "IDPRODUITS" = $5)
         GROUP BY "IDPRODUITS")
       SELECT p."IDPRODUITS" AS "IDPRODUITS", COALESCE(p."CODE_PRODUIT", '') AS "CODE_PRODUIT",
         COALESCE(p."LIBELLE", '') AS "LIBELLE", COALESCE(p."TypeMLV", '') AS "TypeMLV",
         (a.poids - COALESCE(t.poids, 0))::integer AS "POIDSNET", (a.volume - COALESCE(t.volume, 0)) AS "VOLUME"
       FROM apporte a
       JOIN "PRODUITS" p ON p."IDPRODUITS" = a."IDPRODUITS"
       LEFT JOIN transfere t ON t."IDPRODUITS" = a."IDPRODUITS"
       ORDER BY p."LIBELLE"`,
      [campagne ?? null, critere.idApportType, critere.idSiteOrigine, critere.idTransfert ?? null, critere.idProduit ?? null],
      'APPORTS',
    );
    return lignes.map((ligne) => ({ ...ligne, IDPRODUITS: Number(ligne.IDPRODUITS), POIDSNET: Number(ligne.POIDSNET) }));
  }

  private async campagneEnCours(): Promise<number | undefined> {
    const lignes = await lire<{ CampagneEnCours: number | string | null }>(
      'SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1',
      [],
      'SOCIETE',
    );
    const valeur = lignes[0]?.CampagneEnCours;
    return valeur === undefined || valeur === null ? undefined : Number(valeur);
  }
}

/**
 * REQ_ProduitsPoidsVolumeDispo reconstituée en mémoire (démarrage sans base) : apports et produits fournis (aucun par
 * défaut : les tables APPORTS et PRODUITS appartiennent à d'autres lots), transferts lus dans le dépôt du lot.
 */
export class ProduitsDisponiblesReconstitues extends ProduitsDisponiblesPort {
  constructor(
    private readonly transferts: () => Promise<readonly TransfertLu[]>,
    private readonly apports: readonly ApportLu[] = [],
    private readonly produits: readonly ProduitLu[] = [],
    private readonly campagneEnCours?: number,
  ) {
    super();
  }

  async lister(critere: CritereProduitsDisponibles): Promise<ProduitDisponible[]> {
    const campagne = critere.campagne ?? this.campagneEnCours;
    return produitsDisponibles({ ...critere, campagne }, this.apports, await this.transferts(), this.produits);
  }
}

/** Message de la cible (absent de l'origine) : écriture réservée au lot propriétaire, pas encore exposée. */
export const MESSAGE_LIAISONS_SV8_NON_BRANCHEES = 'La suppression des liaisons de l’apurement SV8 n’est pas encore disponible.';

/**
 * Liaisons SV8 sur la base : lecture d'APPORT_TRANSFERT_REPARTITION (DEC-04). La suppression est une écriture dans une
 * table du lot L10 (module declarations-de-recolte-et-sv8) : elle doit passer par sa surface publique, absente de
 * l'espace ; refus 501 d'ici là, sans rien écrire (question au lead back).
 */
export class ApurementSv8SurBase extends ApurementSv8Port {
  async liaisonsExistent(idTransfert: number): Promise<boolean> {
    const lignes = await lire<{ un: number }>(
      'SELECT 1 AS un FROM "APPORT_TRANSFERT_REPARTITION" WHERE "IDAPPORT_TRANSFERT" = $1 LIMIT 1',
      [idTransfert],
      'APPORT_TRANSFERT_REPARTITION',
    );
    return lignes.length > 0;
  }

  async supprimerLiaisons(): Promise<void> {
    throw new BusinessError('not_implemented', MESSAGE_LIAISONS_SV8_NON_BRANCHEES);
  }
}

/** Liaisons SV8 en mémoire : démarrage sans base et tests. */
export class ApurementSv8EnMemoire extends ApurementSv8Port {
  readonly transferts: Set<number>;

  constructor(transfertsLies: readonly number[] = []) {
    super();
    this.transferts = new Set(transfertsLies);
  }

  async liaisonsExistent(idTransfert: number): Promise<boolean> {
    return this.transferts.has(idTransfert);
  }

  async supprimerLiaisons(idTransfert: number): Promise<void> {
    this.transferts.delete(idTransfert);
  }
}
