/** Table d'origine EMAILING_ENTETE : une ligne. Chemin d'API /emailing_entete (openapi.json). */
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
