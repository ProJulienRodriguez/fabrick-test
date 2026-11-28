/** Table d'origine SYS_CHAMPS_COMPLEMENTS_DEFINITION : une ligne, telle que l'API la renvoie (/sys_champs_complements_definition). */
export interface SysChampsComplementsDefinition {
  IDSYS_CHAMPS_COMPLEMENTS_DEFINITION?: number;
  Complement_Numero?: number;
  Table_Lie?: string;
  Nom_Champ?: string;
  Type_Champ?: number;
  Obligatoire?: boolean;
  Nombre_Caracteres?: number;
  Type_Majuscule?: number;
  Borne_Min?: string;
  Borne_Max?: string;
  Nombre_Chiffre_Avant_Virgule?: number;
  Nombre_Chiffre_Apres_Virgule?: number;
  Separateur_Millier?: boolean;
  Choix?: string;
  Commentaire?: string;
  ReporterValeur?: boolean;
  ValeurMultiCampagne?: boolean;
  CodeCorrespondance?: string;
}
