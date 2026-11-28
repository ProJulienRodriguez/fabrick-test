/** Table d'origine DEPOTS : une ligne, telle que l'API la renvoie (/depots). */
export interface Depots {
  IDDEPOTS?: number;
  CODE?: string;
  LIBELLE?: string;
  NOMPROPRIETAIRE?: string;
  GEOLOCALISATION?: string;
  OBSERVATION?: string;
  DATEHEURE_MODIFICATION?: string;
}
