/** Table d'origine PRODUITS : une ligne, telle que l'API la renvoie (/produits). */
export interface Produits {
  IDPRODUITS?: number;
  CODE_PRODUIT?: string;
  LIBELLE?: string;
  IDPRODUITS_DOUANES?: number;
  IDUNITES_STOCKAGES_1?: number;
  IDUNITES_STOCKAGES_2?: number;
  IDFAMILLES_PRODUITS?: number;
  CODE_APPORT?: string;
  CAPACITE_BOUTEILLE?: number;
  DATEHEURE_MODIFICATION?: string;
  DEGRE_MIN?: number;
  DEGRE_MAX?: number;
  DEGRE_BOUTEILLE?: number;
  TypeMLV?: string;
  IDPRODUITS_PAIEMENT?: number;
  CONDITIONNEMENT?: number;
  FISCALISE?: boolean;
  POIDSBRUT?: number;
  POIDSNET?: number;
  IDTYPEPRODUITPRODOUANE?: number;
  IDCATEGORIEPRODUITPRODOUANE?: number;
  IDNOMENCLATURE_CEE?: number;
  IDZONE_VITICOLE?: number;
  DESCRIPTION_COMMERCIALE?: string;
  MARQUE_COMMERCIALE?: string;
  IDPRODUITS_STOCK?: number;
  EXPORT_SORTIE?: boolean;
  EXPORT_LIBELLE?: string;
  ESTINACTIF?: boolean;
}
