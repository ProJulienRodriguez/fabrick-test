/** Table d'origine JOURNAL_DE_BORD : une ligne, telle que l'API la renvoie (/journal_de_bord). */
export interface JournalDeBord {
  IDJOURNAL_DE_BORD?: number;
  NumAction?: number;
  DateHeureLocale?: string;
  DateHeureServeur?: string;
  Libelle_Action?: string;
  Etape?: string;
  Divers1?: string;
  Divers2?: string;
  CheminAssocie?: string;
  Commentaire?: string;
  Utilisateur?: string;
  NomMachine?: string;
  Version?: string;
}
