/** Table d'origine SV8_ZONE_VITICOLE_PRODUIT : une ligne, telle que l'API la renvoie (/sv8_zone_viticole_produit). */
export interface Sv8ZoneViticoleProduit {
  id?: number;
  IDSV8_PRODUIT?: number;
  IDZONE_VITICOLE?: number;
  TAUX?: number;
  DATEHEURE_MODIFICATION?: string;
}
