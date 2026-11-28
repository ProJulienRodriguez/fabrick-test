/** Table d'origine TYPES_DROITS : une ligne, telle que l'API la renvoie (/types_droits). */
export interface TypesDroits {
  IDTYPES_DROITS?: number;
  CODE_TYPE_DROIT?: string;
  LIBELLE?: string;
  DROIT_CIRCULATION?: number;
  DROIT_SECU?: number;
  DATEHEURE_MODIFICATION?: string;
}
