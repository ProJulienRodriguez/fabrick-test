/** Table d'origine SV8_VOLUME : une ligne, telle que l'API la renvoie (/sv8_volume). */
export interface Sv8Volume {
  IDSV8_VOLUME?: number;
  CAMPAGNE?: number;
  IDSV8_PRODUIT?: number;
  IDAPPORTEURS?: number;
  IDZONE_VITICOLE?: number;
  HLPRO?: number;
  TAUX?: number;
  ALCLIV?: number;
  DATEHEURE_MODIFICATION?: string;
  HLTOTAUX?: number;
}
