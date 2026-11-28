/** Table d'origine FOURNISSEURS : une ligne, telle que l'API la renvoie (/fournisseurs). */
export interface Fournisseurs {
  IDFOURNISSEURS?: number;
  CODE_FOURNISSEUR?: string;
  RAISON_SOCIALE?: string;
  NOM?: string;
  PRENOM?: string;
  ADRESSE1?: string;
  ADRESSE2?: string;
  CODEPOSTAL?: string;
  VILLE?: string;
  TELEPHONE1?: string;
  TELEPHONE2?: string;
  TELEPHONEPORTABLEE?: string;
  TELECOPIEE?: string;
  ADRESSEEMAIL?: string;
  ADRESSESITE?: string;
  DATEHEURE_MODIFICATION?: string;
}
