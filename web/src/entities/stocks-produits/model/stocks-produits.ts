/** Table d'origine STOCKS_PRODUITS : une ligne, telle que l'API la renvoie (/stocks_produits). */
export interface StocksProduits {
  IDSTOCKS_PRODUITS?: number;
  IDPRODUITS?: number;
  IDSITES_DISTILLERIES?: number;
  IDSOUS_ENTREPOSITAIRES?: number;
  QTE?: number;
  QTE_PIQUETTE?: number;
  DATEHEURE_MODIFICATION?: string;
  QTE_ALCOOL?: number;
}
