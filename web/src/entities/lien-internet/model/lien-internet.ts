/** Table d'origine LIEN_INTERNET : une ligne, telle que l'API la renvoie (/lien_internet). */
export interface LienInternet {
  IDLIEN_INTERNET?: number;
  IDTypeLien?: number;
  Libelle_TypeLien?: string;
  Famille?: string;
  Designation?: string;
  Adresse?: string;
  DATEHEURE_MODIFICATION?: string;
}
