/** Table d'origine COURTIERS : une ligne, telle que l'API la renvoie (/courtiers). */
export interface Courtiers {
  IDCOURTIERS?: number;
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
}
