/** Table d'origine CONTACTS : une ligne, telle que l'API la renvoie (/contacts). */
export interface Contacts {
  IDCONTACTS?: number;
  NOM?: string;
  PRENOM?: string;
  TELEPHONE1?: string;
  TELEPHONE2?: string;
  TELEPHONEPORTABLE?: string;
  ADRESSEEMAIL?: string;
  ENVOI_EMAILING?: boolean;
  IDCONTACT_FONCTION?: number;
  DATEHEURE_MODIFICATION?: string;
  ADRESSE1?: string;
  ADRESSE2?: string;
  CODEPOSTAL?: string;
  VILLE?: string;
  PAYS?: string;
  NUM_MANDAT?: string;
  OBSERVATIONS?: string;
  INVITATIONAG?: boolean;
}
