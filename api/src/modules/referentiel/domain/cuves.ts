/** Table d'origine CUVES : une ligne. Chemin d'API /cuves (openapi.json). */
export interface Cuves {
  IDCUVES?: number;
  CODE?: string;
  LIBELLE?: string;
  IDSITES_DISTILLERIES?: number;
  EST_INACTIF?: boolean;
  DATEHEURE_MODIFICATION?: string;
}
