/** Table d'origine EMAILING_DETAIL : une ligne, telle que l'API la renvoie (/emailing_detail). */
export interface EmailingDetail {
  IDEMAILING_DETAIL?: number;
  IDEMAILING_ENTETE?: number;
  IDAPPORTEURS?: number;
  ADRESSEEMAIL?: string;
  PIECEJOINTE?: string;
  ENVOIPARCOURRIER?: boolean;
  DATEHEURE_MODIFICATION?: string;
  ADRESSEEMAIL2?: string;
  ADRESSEEMAIL3?: string;
  STATUTENVOI?: string;
}
