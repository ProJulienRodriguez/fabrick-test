/** Table d'origine TVA_TAUX : une ligne, telle que l'API la renvoie (/tva_taux). */
export interface TvaTaux {
  IDTVA_TAUX?: number;
  CODE?: string;
  LIBELLE?: string;
  TAUX?: number;
  NUM_CPT?: string;
  DATEHEURE_MODIFICATION?: string;
}
