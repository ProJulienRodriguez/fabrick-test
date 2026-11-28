/** Table d'origine FAMILLES_PRODUITS_PAIEMENT : une ligne, telle que l'API la renvoie (/familles_produits_paiement). */
export interface FamillesProduitsPaiement {
  IDFAMILLES_PRODUITS_PAIEMENT?: number;
  CODE_FAMILLE?: string;
  LIBELLE?: string;
  DATEHEURE_MODIFICATION?: string;
  NUM_CPT_ADH?: string;
  NUM_CPT_NADH?: string;
  SECTION_ANALYTIQUE_ADH?: string;
  SECTION_ANALYTIQUE_NADH?: string;
}
