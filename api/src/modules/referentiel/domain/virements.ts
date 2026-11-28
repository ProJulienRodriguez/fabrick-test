/** Table d'origine VIREMENTS : une ligne. Chemin d'API /virements (openapi.json). */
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
