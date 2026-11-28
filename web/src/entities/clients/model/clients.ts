/** Table d'origine CLIENTS : une ligne, telle que l'API la renvoie (/clients). */
export interface Clients {
  IDCLIENTS?: number;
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
  DATEHEURE_MODIFICATION?: string;
  PAYS?: string;
  NUM_TVA?: string;
  NUM_ACCISE?: string;
}
