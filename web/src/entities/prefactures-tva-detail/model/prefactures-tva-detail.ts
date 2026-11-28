/** Table d'origine PREFACTURES_TVA_DETAIL : une ligne, telle que l'API la renvoie (/prefactures_tva_detail). */
export interface PrefacturesTvaDetail {
  IDPREFACTURES_TVA_DETAIL?: number;
  IDPREFACTURES_ENTETES?: number;
  MONTANT_HT?: number;
  IDTVA_TAUX?: number;
  CODE_TVA_TAUX?: string;
  TVA_TAUX?: number;
  MONTANT_TVA?: number;
  MONTANT_TTC?: number;
  DATEHEURE_MODIFICATION?: string;
}
