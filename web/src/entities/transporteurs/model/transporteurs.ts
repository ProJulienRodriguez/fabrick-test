/** Table d'origine TRANSPORTEURS : une ligne, telle que l'API la renvoie (/transporteurs). */
export interface Transporteurs {
  IDTRANSPORTEURS?: number;
  CODE?: string;
  RAISON_SOCIALE?: string;
  NOM?: string;
  PRENOM?: string;
  ADRESSE1?: string;
  ADRESSE2?: string;
  CODEPOSTAL?: string;
  VILLE?: string;
  TELEPHONE1?: string;
  TELEPHONE2?: string;
  TELEPHONEPORTABLE?: string;
  TELECOPIE?: string;
  ADRESSEEMAIL?: string;
  ADRESSESITE?: string;
  FACTRS?: boolean;
  DATEHEURE_MODIFICATION?: string;
  OBSERVATION?: string;
  PAYS?: string;
  NUM_TVA?: string;
}
