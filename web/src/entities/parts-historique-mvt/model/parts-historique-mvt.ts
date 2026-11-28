/** Table d'origine PARTS_HISTORIQUE_MVT : une ligne, telle que l'API la renvoie (/parts_historique_mvt). */
export interface PartsHistoriqueMvt {
  IDPARTS_HISTORIQUE?: number;
  CAMPAGNE?: number;
  NUM_ORDRE?: string;
  NUM_FOLIO?: string;
  DATE_MVT?: string;
  IDPARTS_CODEMVT?: number;
  IDPARTS_TYPE?: number;
  IDAPPORTEURS?: number;
  DEBIT?: number;
  CREDIT?: number;
  LIBELLE?: string;
  OBSERVATION?: string;
  IDAPPORTEURS_CONTREPARTIE?: number;
  MOUVEMENT_VALIDE?: boolean;
  DATEHEURE_MODIFICATION?: string;
}
