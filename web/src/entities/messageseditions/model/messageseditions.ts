/** Table d'origine MESSAGESEDITIONS : une ligne, telle que l'API la renvoie (/messageseditions). */
export interface Messageseditions {
  IdMessageEdition?: number;
  NoTable?: number;
  NoOrdre?: number;
  NomEtat?: string;
  TexteParametre?: string;
  TexteOfficiel?: string;
  TexteOfficielON?: boolean;
  TexteofficielModifie?: boolean;
  IdTypeMessage?: number;
  EnFctCritere?: boolean;
  IdCritGenRef?: number;
}
