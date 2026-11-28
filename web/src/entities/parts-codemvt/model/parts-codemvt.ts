/** Table d'origine PARTS_CODEMVT : une ligne, telle que l'API la renvoie (/parts_codemvt). */
export interface PartsCodemvt {
  IDPARTS_CODEMVT?: number;
  CODE?: string;
  LIBELLE?: string;
  SENS?: string;
  CONTREPARTIE?: boolean;
  DATEHEURE_MODIFICATION?: string;
}
