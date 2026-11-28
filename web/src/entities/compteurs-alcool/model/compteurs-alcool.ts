/** Table d'origine COMPTEURS_ALCOOL : une ligne, telle que l'API la renvoie (/compteurs_alcool). */
export interface CompteursAlcool {
  IDCOMPTEURS_ALCOOL?: number;
  IDSITES_DISTILLERIES?: number;
  NUM_COMPTEUR?: string;
  INDEX_VOLUME?: number;
  INDEX_ALCOOL?: number;
  DATEHEURE_MODIFICATION?: string;
  PRCT_FREINTE?: number;
}
