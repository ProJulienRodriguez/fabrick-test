/** Table d'origine ZCODESPOSTAUX : une ligne. Chemin d'API /zcodespostaux (openapi.json). */
export interface Zcodespostaux {
  IDZCODESPOSTAUX?: number;
  CodePostal?: string;
  Ville?: string;
  /** colonne d'origine Département */
  Departement?: string;
  Region?: string;
  Commune?: string;
  Arrondissement?: string;
  Canton?: string;
  ChefLieu?: number;
  CDC?: string;
  FlagCommune?: boolean;
}
