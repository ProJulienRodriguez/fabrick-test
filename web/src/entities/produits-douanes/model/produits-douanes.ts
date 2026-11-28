/** Table d'origine PRODUITS_DOUANES : une ligne, telle que l'API la renvoie (/produits_douanes). */
export interface ProduitsDouanes {
  IDPRODUITS_DOUANES?: number;
  CODE_PRODUIT_DOUANE?: string;
  LIBELLE?: string;
  ID_CATEGORIE_PRODUIT?: number;
  CODE_PRODOUANE?: string;
  IDTYPES_DROITS?: number;
  DATEHEURE_MODIFICATION?: string;
  IDFAMILLES_PRODUITS_DOUANES?: number;
  DEGRE?: number;
}
