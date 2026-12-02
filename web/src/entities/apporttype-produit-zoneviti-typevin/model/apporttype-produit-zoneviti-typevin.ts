/** Table d'origine APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN : une ligne, telle que l'API la renvoie (/apporttype_produit_zoneviti_typevin). */
export interface ApporttypeProduitZonevitiTypevin {
  IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN?: number;
  DEGMAXI?: number;
  DEGMINI?: number;
  IDAPPORT_TYPE?: number;
  IDTYPEVIN?: number;
  IDPRODUITS?: number;
  DATEHEURE_MODIFICATION?: string;
  IDZONE_VITICOLE?: number;
  DEGOBL?: boolean;
}

/**
 * Ligne de la composition d'un type d'apport (grille « Produits d'apport » de la fiche), telle que la renvoient
 * `composition` et `enregistrer-composition` (CONTRAT-LOT.md). Liaisons à `null` ou `0` : « aucun ». Degrés
 * NUMERIC(24,6), relus en chaîne depuis la base (DEC-33).
 */
export interface LigneComposition {
  IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN?: number;
  IDAPPORT_TYPE?: number | null;
  IDTYPEVIN?: number | null;
  IDPRODUITS?: number | null;
  IDZONE_VITICOLE?: number | null;
  DEGMINI?: string | number | null;
  DEGMAXI?: string | number | null;
  DEGOBL?: boolean | null;
}

/** Produit proposé pour une ligne de composition (`produits-proposes`, CONTRAT-LOT.md), trié par libellé. */
export interface ProduitPropose {
  IDPRODUITS: number;
  CODE_PRODUIT?: string | null;
  LIBELLE?: string | null;
  TypeMLV?: string | null;
}

/** Corps de `enregistrer-composition` : le type d'apport enregistré et la grille entière. */
export interface DemandeComposition {
  IDAPPORT_TYPE: number;
  lignes: ReadonlyArray<Pick<LigneComposition, 'IDTYPEVIN' | 'IDPRODUITS' | 'IDZONE_VITICOLE' | 'DEGMINI' | 'DEGMAXI' | 'DEGOBL'>>;
}
