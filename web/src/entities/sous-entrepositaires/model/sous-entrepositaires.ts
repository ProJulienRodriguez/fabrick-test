/** Table d'origine SOUS_ENTREPOSITAIRES : une ligne, telle que l'API la renvoie (/sous_entrepositaires). */
export interface SousEntrepositaires {
  IDSOUS_ENTREPOSITAIRES?: number;
  IDSITES_DISTILLERIES?: number;
  CODE_SOUS_ENTREPOSITAIRE?: string;
  LIBELLE?: string;
  NUM_ACCISE?: string;
  DATEHEURE_MODIFICATION?: string;
  CodeFRAgrimer?: string;
}
