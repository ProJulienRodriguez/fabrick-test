import { BusinessError } from '../../../../core/errors/business-error';
import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import {
  ActualisationOperationsDrmPort,
  CompteursMensuelsDrmPort,
  LecturesDrmPort,
  StockAuDrmPort,
} from '../../application/ports/donnees-drm.port';
import type { DrmCompteursAlcoolMensuelRepository } from '../../application/ports/drm-compteurs-alcool-mensuel.repository';
import { TYPE_OPERATION_DRM, instantLocal, type IndexCompteurDrm, type LigneStockDrm, type OperationDrm, type ProduitDrm } from '../../domain/rules/generation-drm';

const nombre = (v: unknown): number => (v === null || v === undefined || v === '' ? 0 : Number(v));
const texte = (v: unknown): string => (v === null || v === undefined ? '' : String(v));
const deux = (n: number): string => String(n).padStart(2, '0');

/** Date-heure lue en base (Date, heure locale du serveur) ou texte → AAAA-MM-JJTHH:MM:SS. */
function dateHeure(v: unknown): string {
  if (v instanceof Date) {
    return `${v.getFullYear()}-${deux(v.getMonth() + 1)}-${deux(v.getDate())}T${deux(v.getHours())}:${deux(v.getMinutes())}:${deux(v.getSeconds())}`;
  }
  return instantLocal(texte(v));
}

type Ligne = Record<string, unknown>;

/** Lectures sur la base (DEC-04, données reprises) : OPERATIONS_ENTETES / OPERATIONS_LIGNES et produits. */
export class LecturesDrmSurBase extends LecturesDrmPort {
  async operationsDuSite(idSite: number): Promise<OperationDrm[]> {
    try {
      const { rows } = await executant().query<Ligne>(
        'SELECT e."IDOPERATIONS_ENTETES", e."AAAAMM", e."DATE_MVT", e."IDTYPE_OPERATION", e."IDSITES_DISTILLERIES", ' +
          'e."IDSOUS_ENTREPOSITAIRES", e."IDTYPE_SORTIE", e."IDTYPE_REGIE", e."IDCOMPTEURS_ALCOOL", e."NUM_COMPTEUR", ' +
          'e."INDEX_VOLUME_APRES", e."INDEX_ALCOOL_APRES", l."IDOPERATIONS_LIGNES", l."IDPRODUITS", l."LIBELLE_PRODUIT", ' +
          'l."IDPRODUITS_DOUANES", l."LIBELLE_PRODUIT_DOUANE", l."IDFAMILLES_PRODUITS_DOUANES", l."ID_CATEGORIE_PRODUIT", ' +
          'l."LIBELLE_UNITE_1", l."DROIT_CIRCULATION", l."DROIT_SECU", l."DEGRE", l."CAPACITE_BOUTEILLE", l."PRODUIT_ENTREE", ' +
          'l."QTE_ENTREE", l."QTE_PIQUETTE_ENTREE", l."QTE_ALCOOL_ENTREE", l."QTE_SORTIE", l."QTE_PIQUETTE_SORTIE", ' +
          'l."QTE_ALCOOL_SORTIE", l."QTE_CONSTATEE", l."QTE_PIQUETTE_CONSTATEE", l."QTE_ALCOOL_CONSTATEE", p."TypeMLV", pd."DEGRE" AS "DEGRE_PRODUIT_DOUANE" ' +
          'FROM "OPERATIONS_ENTETES" e LEFT JOIN "OPERATIONS_LIGNES" l ON l."IDOPERATIONS_ENTETES" = e."IDOPERATIONS_ENTETES" ' +
          'LEFT JOIN "PRODUITS" p ON p."IDPRODUITS" = l."IDPRODUITS" ' +
          'LEFT JOIN "PRODUITS_DOUANES" pd ON pd."IDPRODUITS_DOUANES" = l."IDPRODUITS_DOUANES" ' +
          'WHERE e."IDSITES_DISTILLERIES" = $1',
        [idSite],
      );
      return regrouper(rows);
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }

  async produits(ids: readonly number[]): Promise<ProduitDrm[]> {
    if (ids.length === 0) return [];
    try {
      const { rows } = await executant().query<Ligne>(
        'SELECT p."IDPRODUITS", p."TypeMLV", p."IDPRODUITS_DOUANES", pd."IDFAMILLES_PRODUITS_DOUANES", pd."LIBELLE" AS "LIBELLE_PRODUIT_DOUANE", ' +
          'pd."ID_CATEGORIE_PRODUIT", u."LIBELLE" AS "LIBELLE_UNITE_1", p."CAPACITE_BOUTEILLE", p."DEGRE_BOUTEILLE" ' +
          'FROM "PRODUITS" p LEFT JOIN "PRODUITS_DOUANES" pd ON pd."IDPRODUITS_DOUANES" = p."IDPRODUITS_DOUANES" ' +
          'LEFT JOIN "UNITES_STOCKAGES" u ON u."IDUNITES_STOCKAGES" = p."IDUNITES_STOCKAGES_1" WHERE p."IDPRODUITS" = ANY($1::bigint[])',
        [ids],
      );
      return rows.map((r) => ({
        IDPRODUITS: nombre(r.IDPRODUITS),
        TypeMLV: texte(r.TypeMLV),
        IDPRODUITS_DOUANES: nombre(r.IDPRODUITS_DOUANES),
        IDFAMILLES_PRODUITS_DOUANES: nombre(r.IDFAMILLES_PRODUITS_DOUANES),
        LIBELLE_PRODUIT_DOUANE: texte(r.LIBELLE_PRODUIT_DOUANE),
        ID_CATEGORIE_PRODUIT: nombre(r.ID_CATEGORIE_PRODUIT),
        LIBELLE_UNITE_1: texte(r.LIBELLE_UNITE_1),
        CAPACITE_BOUTEILLE: nombre(r.CAPACITE_BOUTEILLE),
        DEGRE: nombre(r.DEGRE_BOUTEILLE),
      }));
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}

/** Regroupe les lignes jointes (en-tête × ligne) en opérations. */
function regrouper(rows: readonly Ligne[]): OperationDrm[] {
  const operations = new Map<number, OperationDrm>();
  for (const r of rows) {
    const id = nombre(r.IDOPERATIONS_ENTETES);
    const op = operations.get(id) ?? {
      IDOPERATIONS_ENTETES: id,
      AAAAMM: texte(r.AAAAMM),
      DATE_MVT: dateHeure(r.DATE_MVT),
      IDTYPE_OPERATION: nombre(r.IDTYPE_OPERATION),
      IDSITES_DISTILLERIES: nombre(r.IDSITES_DISTILLERIES),
      IDSOUS_ENTREPOSITAIRES: nombre(r.IDSOUS_ENTREPOSITAIRES),
      IDTYPE_SORTIE: nombre(r.IDTYPE_SORTIE),
      IDTYPE_REGIE: nombre(r.IDTYPE_REGIE),
      IDCOMPTEURS_ALCOOL: nombre(r.IDCOMPTEURS_ALCOOL),
      NUM_COMPTEUR: texte(r.NUM_COMPTEUR),
      INDEX_VOLUME_APRES: nombre(r.INDEX_VOLUME_APRES),
      INDEX_ALCOOL_APRES: nombre(r.INDEX_ALCOOL_APRES),
      lignes: [],
    };
    operations.set(id, op);
    if (r.IDOPERATIONS_LIGNES !== null && r.IDOPERATIONS_LIGNES !== undefined) op.lignes.push(ligneOperation(r));
  }
  return [...operations.values()];
}

function ligneOperation(r: Ligne): OperationDrm['lignes'][number] {
  return {
    IDOPERATIONS_LIGNES: nombre(r.IDOPERATIONS_LIGNES),
    IDPRODUITS: nombre(r.IDPRODUITS),
    LIBELLE_PRODUIT: texte(r.LIBELLE_PRODUIT),
    IDPRODUITS_DOUANES: nombre(r.IDPRODUITS_DOUANES),
    LIBELLE_PRODUIT_DOUANE: texte(r.LIBELLE_PRODUIT_DOUANE),
    IDFAMILLES_PRODUITS_DOUANES: nombre(r.IDFAMILLES_PRODUITS_DOUANES),
    ID_CATEGORIE_PRODUIT: nombre(r.ID_CATEGORIE_PRODUIT),
    LIBELLE_UNITE_1: texte(r.LIBELLE_UNITE_1),
    DROIT_CIRCULATION: nombre(r.DROIT_CIRCULATION),
    DROIT_SECU: nombre(r.DROIT_SECU),
    DEGRE: nombre(r.DEGRE),
    CAPACITE_BOUTEILLE: nombre(r.CAPACITE_BOUTEILLE),
    PRODUIT_ENTREE: r.PRODUIT_ENTREE === true,
    QTE_ENTREE: nombre(r.QTE_ENTREE),
    QTE_PIQUETTE_ENTREE: nombre(r.QTE_PIQUETTE_ENTREE),
    QTE_ALCOOL_ENTREE: nombre(r.QTE_ALCOOL_ENTREE),
    QTE_SORTIE: nombre(r.QTE_SORTIE),
    QTE_PIQUETTE_SORTIE: nombre(r.QTE_PIQUETTE_SORTIE),
    QTE_ALCOOL_SORTIE: nombre(r.QTE_ALCOOL_SORTIE),
    QTE_CONSTATEE: nombre(r.QTE_CONSTATEE),
    QTE_PIQUETTE_CONSTATEE: nombre(r.QTE_PIQUETTE_CONSTATEE),
    QTE_ALCOOL_CONSTATEE: nombre(r.QTE_ALCOOL_CONSTATEE),
    TypeMLV: texte(r.TypeMLV),
    DEGRE_PRODUIT_DOUANE: nombre(r.DEGRE_PRODUIT_DOUANE),
  };
}

/** Doublure : opérations et produits fournis (tests, démarrage sans base : aucune donnée). */
export class LecturesDrmEnMemoire extends LecturesDrmPort {
  constructor(
    readonly operations: OperationDrm[] = [],
    private readonly catalogue: ProduitDrm[] = [],
  ) {
    super();
  }

  async operationsDuSite(idSite: number): Promise<OperationDrm[]> {
    return this.operations.filter((op) => op.IDSITES_DISTILLERIES === idSite);
  }

  async produits(ids: readonly number[]): Promise<ProduitDrm[]> {
    return this.catalogue.filter((p) => ids.includes(p.IDPRODUITS));
  }
}

/** Messages de la cible (absents de l'origine) : surfaces public/ d'operations-de-cave pas encore exposées. */
export const MESSAGE_STOCK_DRM_NON_BRANCHE = 'Le stock de début de la DRM n’est pas encore disponible.';
export const MESSAGE_ACTUALISATION_DRM_NON_BRANCHEE = 'L’actualisation des opérations de la DRM n’est pas encore disponible.';

/** Stock au : en attente de StockAuPort exposé par operations-de-cave/public/ (refus 501, rien d'écrit). */
export class StockAuDrmNonBranche extends StockAuDrmPort {
  async lire(): Promise<LigneStockDrm[]> {
    throw new BusinessError('not_implemented', MESSAGE_STOCK_DRM_NON_BRANCHE);
  }
}

/** Actualisation : en attente d'une écriture exposée par operations-de-cave/public/ (refus 501, transaction annulée). */
export class ActualisationOperationsDrmNonBranchee extends ActualisationOperationsDrmPort {
  async actualiser(): Promise<void> {
    throw new BusinessError('not_implemented', MESSAGE_ACTUALISATION_DRM_NON_BRANCHEE);
  }
}

/** Doublure de l'actualisation : retient les opérations et lignes actualisées. */
export class ActualisationOperationsDrmEnMemoire extends ActualisationOperationsDrmPort {
  readonly appels: Array<{ entetes: number[]; lignes: number[] }> = [];

  async actualiser(idsEntetes: readonly number[], idsLignes: readonly number[]): Promise<void> {
    this.appels.push({ entetes: [...idsEntetes], lignes: [...idsLignes] });
  }
}

/**
 * Doublure de Req_Stock_AU sur les opérations en mémoire, selon l'hypothèse StockAu : par produit, dernier inventaire
 * jusqu'à la date (quantités constatées), puis entrées (+) et sorties (−) postérieures jusqu'à la date, borne incluse.
 * Simplification de la doublure : toute entrée et toute sortie compte, piquette comprise.
 */
export class StockAuDrmEnMemoire extends StockAuDrmPort {
  constructor(private readonly lectures: LecturesDrmEnMemoire) {
    super();
  }

  async lire(date: string, idSite: number, idSousEntrepositaire: number | undefined, idProduit?: number): Promise<LigneStockDrm[]> {
    const borne = instantLocal(date);
    const retenues = this.lectures.operations
      .filter((op) => op.IDSITES_DISTILLERIES === idSite && instantLocal(op.DATE_MVT) <= borne)
      .filter((op) => idSousEntrepositaire === undefined || (op.IDSOUS_ENTREPOSITAIRES || 0) === (idSousEntrepositaire || 0))
      .sort((a, b) => instantLocal(a.DATE_MVT).localeCompare(instantLocal(b.DATE_MVT)) || a.IDOPERATIONS_ENTETES - b.IDOPERATIONS_ENTETES);
    const stock = new Map<number, LigneStockDrm>();
    for (const op of retenues) {
      for (const l of op.lignes) {
        if (idProduit !== undefined && l.IDPRODUITS !== idProduit) continue;
        const s = stock.get(l.IDPRODUITS) ?? { IDPRODUITS: l.IDPRODUITS, QTE: 0, QTE_PIQUETTE: 0, QTE_ALCOOL_PUISSANCE: 0 };
        stock.set(l.IDPRODUITS, appliquer(s, op.IDTYPE_OPERATION, l));
      }
    }
    return [...stock.values()];
  }
}

function appliquer(s: LigneStockDrm, typeOperation: number, l: OperationDrm['lignes'][number]): LigneStockDrm {
  if (typeOperation === TYPE_OPERATION_DRM.Inventaire) {
    return { IDPRODUITS: s.IDPRODUITS, QTE: l.QTE_CONSTATEE, QTE_PIQUETTE: l.QTE_PIQUETTE_CONSTATEE, QTE_ALCOOL_PUISSANCE: l.QTE_ALCOOL_CONSTATEE };
  }
  const signe = l.PRODUIT_ENTREE ? 1 : -1;
  return {
    IDPRODUITS: s.IDPRODUITS,
    QTE: s.QTE + signe * (l.PRODUIT_ENTREE ? l.QTE_ENTREE : l.QTE_SORTIE),
    QTE_PIQUETTE: s.QTE_PIQUETTE + signe * (l.PRODUIT_ENTREE ? l.QTE_PIQUETTE_ENTREE : l.QTE_PIQUETTE_SORTIE),
    QTE_ALCOOL_PUISSANCE: s.QTE_ALCOOL_PUISSANCE + signe * (l.PRODUIT_ENTREE ? l.QTE_ALCOOL_ENTREE : l.QTE_ALCOOL_SORTIE),
  };
}

/** Lignes mensuelles sur la base (table du lot, sans clé primaire) : purge et ajout dans la transaction en cours. */
export class CompteursMensuelsDrmSurBase extends CompteursMensuelsDrmPort {
  async existent(idSite: number, aaaamm: string): Promise<boolean> {
    try {
      const resultat = await executant().query(
        'SELECT 1 FROM "DRM_COMPTEURS_ALCOOL_MENSUEL" WHERE "IDSITES_DISTILLERIES" = $1 AND "AAAAMM" = $2 LIMIT 1',
        [idSite, aaaamm],
      );
      return (resultat.rowCount ?? 0) > 0;
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }

  async remplacer(idSite: number, aaaamm: string, index: readonly IndexCompteurDrm[]): Promise<void> {
    try {
      await executant().query('DELETE FROM "DRM_COMPTEURS_ALCOOL_MENSUEL" WHERE "IDSITES_DISTILLERIES" = $1 AND "AAAAMM" = $2', [idSite, aaaamm]);
      for (const i of index) {
        await executant().query(
          'INSERT INTO "DRM_COMPTEURS_ALCOOL_MENSUEL" ("IDSITES_DISTILLERIES", "IDCOMPTEURS_ALCOOL", "NUM_COMPTEUR", "AAAAMM", "INDEX_VOLUME", "INDEX_ALCOOL") ' +
            'VALUES ($1, $2, $3, $4, $5, $6)',
          [idSite, i.IDCOMPTEURS_ALCOOL, i.NUM_COMPTEUR, aaaamm, i.INDEX_VOLUME, i.INDEX_ALCOOL],
        );
      }
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}

/** Lignes mensuelles sur le dépôt du module (dépôt en mémoire, qui a un identifiant technique). */
export class CompteursMensuelsDrmSurDepot extends CompteursMensuelsDrmPort {
  constructor(private readonly depot: DrmCompteursAlcoolMensuelRepository) {
    super();
  }

  async existent(idSite: number, aaaamm: string): Promise<boolean> {
    return (await this.depot.findAll()).some((l) => Number(l.IDSITES_DISTILLERIES) === idSite && String(l.AAAAMM) === aaaamm);
  }

  async remplacer(idSite: number, aaaamm: string, index: readonly IndexCompteurDrm[]): Promise<void> {
    for (const l of await this.depot.findAll()) {
      if (Number(l.IDSITES_DISTILLERIES) === idSite && String(l.AAAAMM) === aaaamm) await this.depot.remove(String(l.id));
    }
    for (const i of index) {
      await this.depot.create({ IDSITES_DISTILLERIES: idSite, IDCOMPTEURS_ALCOOL: i.IDCOMPTEURS_ALCOOL, NUM_COMPTEUR: i.NUM_COMPTEUR, AAAAMM: aaaamm, INDEX_VOLUME: i.INDEX_VOLUME, INDEX_ALCOOL: i.INDEX_ALCOOL });
    }
  }
}
