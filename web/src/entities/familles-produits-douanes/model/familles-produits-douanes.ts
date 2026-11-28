/** Table d'origine FAMILLES_PRODUITS_DOUANES : une ligne, telle que l'API la renvoie (/familles_produits_douanes). */
export interface FamillesProduitsDouanes {
  IDFAMILLES_PRODUITS_DOUANES?: number;
  CODE_FAMILLE?: string;
  LIBELLE?: string;
  ORDRE_REGIE?: number;
  DATEHEURE_MODIFICATION?: string;
}
