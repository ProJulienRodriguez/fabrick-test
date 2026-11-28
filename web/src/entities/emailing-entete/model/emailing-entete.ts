/** Table d'origine EMAILING_ENTETE : une ligne, telle que l'API la renvoie (/emailing_entete). */
export interface EmailingEntete {
  IDEMAILING_ENTETE?: number;
  DATE?: string;
  HEURE?: string;
  LIBELLE?: string;
  OBJETDUMAIL?: string;
  CORPSDUMAIL?: string;
  LETTRESCOURRIER?: string;
  DEMANDEACCUSEDELECTURE?: boolean;
  DATEHEURE_MODIFICATION?: string;
  PIECEJOINTE_COMPLEMENTAIRE_NOM?: string;
  PIECEJOINTE_COMPLEMENTAIRE?: string;
  STATUTENVOI?: string;
}
