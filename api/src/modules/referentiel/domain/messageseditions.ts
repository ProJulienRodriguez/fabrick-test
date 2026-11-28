/** Table d'origine MESSAGESEDITIONS : une ligne. Chemin d'API /messageseditions (openapi.json). */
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
