/** Table d'origine SYS_PARAMS_DEFINITIONS : une ligne, telle que l'API la renvoie (/sys_params_definitions). */
export interface SysParamsDefinitions {
  IDSYS_PARAMS_DEFINITIONS?: number;
  Famille?: string;
  Clef?: string;
  Type_De_Valeur?: string;
  Type_De_Parametre?: string;
  Niveau_De_Deploiement?: number;
  Nombre_Decimale?: number;
  Titre?: string;
  Valeur_Par_Defaut?: string;
  Borne_Min?: string;
  Borne_Max?: string;
  Liste_Valeurs_Possibles?: string;
  Parametre_Systeme?: boolean;
  Commentaire?: string;
  PremierEnregistrementListe?: string;
  NumOrdre?: number;
  FiltreSupplementaireSiMultiSociete?: string;
}
