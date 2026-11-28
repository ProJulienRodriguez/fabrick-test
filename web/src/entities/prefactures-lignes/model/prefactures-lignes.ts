/** Table d'origine PREFACTURES_LIGNES : une ligne, telle que l'API la renvoie (/prefactures_lignes). */
export interface PrefacturesLignes {
  IDPREFACTURES_LIGNES?: number;
  IDPREFACTURES_ENTETES?: number;
  NUM_LIGNE?: number;
  IDPRODUITS_PAIEMENT?: number;
  CODE_PRODUITS_PAIEMENT?: string;
  LIBELLE_PRODUITS_PAIEMENT?: string;
  QTE?: number;
  DEGRE?: number;
  ALCP?: number;
  PU?: number;
  PN?: number;
  IDTVA_TAUX?: number;
  CODE_TVA_TAUX?: string;
  TVA_TAUX?: number;
  DATEHEURE_MODIFICATION?: string;
  IDFAMILLES_PRODUITS_PAIEMENT?: number;
}
