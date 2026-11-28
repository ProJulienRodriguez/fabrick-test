/** Table d'origine CUVES : une ligne, telle que l'API la renvoie (/cuves). */
export interface Cuves {
  IDCUVES?: number;
  CODE?: string;
  LIBELLE?: string;
  IDSITES_DISTILLERIES?: number;
  EST_INACTIF?: boolean;
  DATEHEURE_MODIFICATION?: string;
}
