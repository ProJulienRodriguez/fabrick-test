import type { QueryResultRow } from 'pg';
import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { ContextePartsPort } from '../../application/ports/contexte-parts.port';
import type { SoldeApporteur } from '../../domain/rules/controle-sur-dr';
import type { CodeMouvement } from '../../domain/rules/saisie-mouvement';

async function lire<R extends QueryResultRow>(sql: string, params: unknown[], table: string): Promise<R[]> {
  try {
    return (await executant().query<R>(sql, params)).rows;
  } catch (erreur) {
    throw refusDeLaBase(erreur, 'ecriture', table);
  }
}

/** Gestion_Parts_Sociales.Renvoi_Solde_Parts_Sociales (procedures-2.md l. 790-801) : HFSQL lit un DEBIT ou CREDIT vide comme 0. */
const SQL_SOLDE =
  'SELECT COALESCE(SUM(COALESCE(M."DEBIT", 0) - COALESCE(M."CREDIT", 0)), 0) AS "SOLDE" ' +
  'FROM "PARTS_HISTORIQUE_MVT" M JOIN "PARTS_TYPES" T ON M."IDPARTS_TYPE" = T."IDPARTS_TYPE" ' +
  'WHERE M."IDAPPORTEURS" = $1 AND M."CAMPAGNE" <= $2';

/**
 * Contrôle des parts sociales sur déclaration de récolte.RAD_AFFICHE (l. 323-363, 368-373) : soldes de parts positifs (tous mouvements) et moyenne
 * des volumes de DR positifs depuis la première campagne contrôlée, regroupés par apporteur ; seuls les apporteurs
 * trouvés dans APPORTEURS sont gardés ; sélection d'apporteurs facultative (sSelectionApporteur).
 */
const SQL_SOLDES_PARTS_ET_DR =
  'SELECT S."IDAPPORTEURS" AS "id", A."CODE_APPORTEUR" AS "code", A."RAISON_SOCIALE" AS "raison", ' +
  'SUM(S."SOLDE_PARTS_SOC") AS "soldeParts", SUM(ROUND(S."SOLDE_DR", 2)) AS "soldeDr" ' +
  'FROM (' +
  'SELECT "IDAPPORTEURS", SUM(COALESCE("DEBIT", 0) - COALESCE("CREDIT", 0)) AS "SOLDE_PARTS_SOC", 0 AS "SOLDE_DR" ' +
  'FROM "PARTS_HISTORIQUE_MVT" GROUP BY "IDAPPORTEURS" HAVING SUM(COALESCE("DEBIT", 0) - COALESCE("CREDIT", 0)) > 0 ' +
  'UNION ' +
  'SELECT "IDAPPORTEURS", 0 AS "SOLDE_PARTS_SOC", AVG("VOLUME") AS "SOLDE_DR" ' +
  'FROM "DECLARATION_RECOLTE" WHERE "CAMPAGNE" >= $1 GROUP BY "IDAPPORTEURS" HAVING AVG("VOLUME") > 0' +
  ') S JOIN "APPORTEURS" A ON A."IDAPPORTEURS" = S."IDAPPORTEURS" ' +
  'WHERE ($2::bigint[] IS NULL OR S."IDAPPORTEURS" = ANY($2::bigint[])) ' +
  'GROUP BY S."IDAPPORTEURS", A."CODE_APPORTEUR", A."RAISON_SOCIALE"';

interface LigneSoldes {
  id: string | number;
  code: string | null;
  raison: string | null;
  soldeParts: string | number | null;
  soldeDr: string | number | null;
}

/** Lectures sur la base (PARTS_CODEMVT, APPORTEURS, SOCIETE, PARTS_TYPES, DECLARATION_RECOLTE : lecture permise, DEC-04). */
export class ContextePartsSurBase extends ContextePartsPort {
  async codeMouvement(id: number): Promise<CodeMouvement | undefined> {
    const lignes = await lire<{ SENS: string | null; CONTREPARTIE: boolean | null }>(
      'SELECT "SENS", "CONTREPARTIE" FROM "PARTS_CODEMVT" WHERE "IDPARTS_CODEMVT" = $1 LIMIT 1',
      [id],
      'PARTS_CODEMVT',
    );
    const ligne = lignes[0];
    return ligne ? { sens: ligne.SENS ?? '', contrepartie: ligne.CONTREPARTIE === true } : undefined;
  }

  async codeApporteur(id: number): Promise<string | undefined> {
    const lignes = await lire<{ CODE_APPORTEUR: string | null }>(
      'SELECT "CODE_APPORTEUR" FROM "APPORTEURS" WHERE "IDAPPORTEURS" = $1 LIMIT 1',
      [id],
      'APPORTEURS',
    );
    return lignes.length === 0 ? undefined : (lignes[0].CODE_APPORTEUR ?? '');
  }

  /**
   * Variables.nCampagneEnCours : HLitPremier(SOCIETE) puis SOCIETE.CampagneEnCours (même lecture que le port
   * « paramètres » du cœur ; déduction : la première société est celle de plus petit IdSocieteSoc).
   */
  async campagneEnCours(): Promise<number | undefined> {
    const lignes = await lire<{ CampagneEnCours: number | string | null }>(
      'SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1',
      [],
      'SOCIETE',
    );
    const valeur = lignes[0]?.CampagneEnCours;
    return valeur === undefined || valeur === null ? undefined : Number(valeur);
  }

  async soldeParts(idApporteur: number, campagne: number): Promise<number> {
    const lignes = await lire<{ SOLDE: string | number }>(SQL_SOLDE, [idApporteur, campagne], 'PARTS_HISTORIQUE_MVT');
    return Number(lignes[0]?.SOLDE ?? 0);
  }

  async soldesPartsEtDr(premiereCampagne: number, apporteurs: readonly number[]): Promise<SoldeApporteur[]> {
    const selection = apporteurs.length === 0 ? null : [...apporteurs];
    const lignes = await lire<LigneSoldes>(SQL_SOLDES_PARTS_ET_DR, [premiereCampagne, selection], 'PARTS_HISTORIQUE_MVT');
    return lignes.map((l) => ({
      idApporteur: Number(l.id),
      codeApporteur: l.code ?? '',
      raisonSociale: l.raison ?? '',
      soldeParts: Number(l.soldeParts ?? 0),
      soldeDr: Number(l.soldeDr ?? 0),
    }));
  }
}

/** Contenu de la doublure : codes mouvements, codes d'apporteurs, campagne en cours, soldes et lignes du contrôle sur DR. */
export interface ContexteEnMemoire {
  codes?: ReadonlyMap<number, CodeMouvement>;
  apporteurs?: ReadonlyMap<number, string>;
  campagne?: number;
  soldes?: ReadonlyMap<number, number>;
  soldesDr?: readonly SoldeApporteur[];
}

/** Doublure : démarrage sans base et tests. Les soldes demandés sont retenus (apporteur, campagne). */
export class ContextePartsEnMemoire extends ContextePartsPort {
  readonly soldesDemandes: Array<{ idApporteur: number; campagne: number }> = [];
  readonly controlesDemandes: Array<{ premiereCampagne: number; apporteurs: readonly number[] }> = [];

  constructor(private readonly contenu: ContexteEnMemoire = {}) {
    super();
  }

  async codeMouvement(id: number): Promise<CodeMouvement | undefined> {
    return this.contenu.codes?.get(id);
  }

  async codeApporteur(id: number): Promise<string | undefined> {
    return this.contenu.apporteurs?.get(id);
  }

  async campagneEnCours(): Promise<number | undefined> {
    return this.contenu.campagne;
  }

  async soldeParts(idApporteur: number, campagne: number): Promise<number> {
    this.soldesDemandes.push({ idApporteur, campagne });
    return this.contenu.soldes?.get(idApporteur) ?? 0;
  }

  async soldesPartsEtDr(premiereCampagne: number, apporteurs: readonly number[]): Promise<SoldeApporteur[]> {
    this.controlesDemandes.push({ premiereCampagne, apporteurs });
    const lignes = this.contenu.soldesDr ?? [];
    return apporteurs.length === 0 ? [...lignes] : lignes.filter((l) => apporteurs.includes(l.idApporteur));
  }
}
