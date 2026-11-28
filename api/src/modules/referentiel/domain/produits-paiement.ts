/** Table d'origine PRODUITS_PAIEMENT : une ligne. Chemin d'API /produits_paiement (openapi.json). */
export interface ProduitsPaiement {
  IDPRODUITS_PAIEMENT?: number;
  CODE?: string;
  LIBELLE?: string;
  IDFAMILLES_PRODUITS_PAIEMENT?: number;
  IDTVA_TAUX?: number;
  PU?: number;
  PARAM_QUANTITE?: number;
  PARAM_DEGRE?: number;
  PARAM_TYPEALCOOL?: number;
  PARAM_ALCOOL?: number;
  PARAM_MONTANT?: number;
  DATEHEURE_MODIFICATION?: string;
  COEFF_CONV_ALCP?: number;
  DEDUCTIONCOLLECTE?: boolean;
  FACTURE_QTE?: boolean;
  FACTURE_DEGRE?: boolean;
  FACTURE_ALCP?: boolean;
  FACTURE_PUHT?: boolean;
}
