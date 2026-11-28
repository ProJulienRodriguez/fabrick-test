/** Table d'origine SYS_CHAMPS_COMPLEMENTS_VALEURS : une ligne, telle que l'API la renvoie (/sys_champs_complements_valeurs). */
export interface SysChampsComplementsValeurs {
  IDSYS_CHAMPS_COMPLEMENTS_VALEURS?: number;
  IDSYS_CHAMPS_COMPLEMENTS_DEFINITION?: number;
  Complement_Numero?: number;
  Table_Lie?: string;
  IdEnrLie?: number;
  Valeur?: string;
  Campagne?: number;
}
