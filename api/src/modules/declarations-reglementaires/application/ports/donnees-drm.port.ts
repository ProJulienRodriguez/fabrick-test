import type { IndexCompteurDrm, LigneStockDrm, OperationDrm, ProduitDrm } from '../../domain/rules/generation-drm';

/*
 * Ports de la génération de la DRM (Genere_DRM). OPERATIONS_ENTETES, OPERATIONS_LIGNES et le calcul du stock
 * appartiennent au module operations-de-cave (écart avec DEC-32, qui les attribue à L3), sans surface public/ :
 * ports locaux, à brancher sur sa surface public/ quand elle existera (lecture par Req_Stock_AU, actualisation des
 * libellés des opérations).
 */

/** Lectures sur données reprises (DEC-04) : opérations du site et produits. */
export abstract class LecturesDrmPort {
  /** Opérations du site (toutes dates : le domaine borne le mois), avec leurs lignes. */
  abstract operationsDuSite(idSite: number): Promise<OperationDrm[]>;
  /** Produits (PRODUITS, PRODUITS_DOUANES, UNITES_STOCKAGES) des identifiants demandés. */
  abstract produits(ids: readonly number[]): Promise<ProduitDrm[]>;
}

/**
 * Req_Stock_AU (hypothèse StockAu) : stock par produit au `dateHeure` (AAAA-MM-JJTHH:MM:SS, borne incluse), pour le site
 * et le sous-entrepositaire (undefined : tous). Surface à exposer par operations-de-cave/public/ (StockAuPort).
 */
export abstract class StockAuDrmPort {
  abstract lire(dateHeure: string, idSite: number, idSousEntrepositaire: number | undefined, idProduit?: number): Promise<LigneStockDrm[]>;
}

/**
 * Actualise_Valeurs_Operation : recopie dans les opérations du mois les libellés et valeurs de référence (site,
 * sous-entrepositaire, compteur, fournisseur, client, produit, produit douane, droits, unités, familles, bouteille).
 * Écriture dans les tables d'operations-de-cave : surface à exposer par operations-de-cave/public/ (DEC-04).
 */
export abstract class ActualisationOperationsDrmPort {
  abstract actualiser(idsEntetes: readonly number[], idsLignes: readonly number[]): Promise<void>;
}

/** Lignes mensuelles de DRM_COMPTEURS_ALCOOL_MENSUEL d'un site et d'un mois (Actualise_Valeurs_Compteurs_Alcool_Mensuel). */
export abstract class CompteursMensuelsDrmPort {
  abstract existent(idSite: number, aaaamm: string): Promise<boolean>;
  /** Purge du mois (HSupprime ligne à ligne) puis ajout d'une ligne par index. */
  abstract remplacer(idSite: number, aaaamm: string, index: readonly IndexCompteurDrm[]): Promise<void>;
}
