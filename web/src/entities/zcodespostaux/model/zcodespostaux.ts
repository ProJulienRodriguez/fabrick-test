/** Table d'origine ZCODESPOSTAUX : une ligne, telle que l'API la renvoie (/zcodespostaux). */
export interface Zcodespostaux {
  IDZCODESPOSTAUX?: number;
  CodePostal?: string;
  Ville?: string;
  Departement?: string;
  Region?: string;
  Commune?: string;
  Arrondissement?: string;
  Canton?: string;
  ChefLieu?: number;
  CDC?: string;
  FlagCommune?: boolean;
}
