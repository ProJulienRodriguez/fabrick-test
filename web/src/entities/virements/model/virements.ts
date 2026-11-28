/** Table d'origine VIREMENTS : une ligne, telle que l'API la renvoie (/virements). */
export interface Virements {
  IDVIREMENTS?: number;
  DATE_VIREMENT?: string;
  IDBANQUES?: number;
  DATEHEURE_MODIFICATION?: string;
  IDMODE_REGLEMENT?: number;
  DATE_DU?: string;
  DATE_AU?: string;
  TYPE?: number;
  CAMPAGNE?: number;
  LIBELLE?: string;
  IDSITES_DISTILLERIES?: number;
}
