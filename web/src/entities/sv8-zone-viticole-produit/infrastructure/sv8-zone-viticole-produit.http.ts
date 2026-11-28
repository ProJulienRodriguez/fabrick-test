import { http } from '../../../shared/api';
import type { Sv8ZoneViticoleProduit } from '../model/sv8-zone-viticole-produit';
import type { Sv8ZoneViticoleProduitGateway } from '../api/sv8-zone-viticole-produit.gateway';

/** Adaptateur HTTP du port : ressource /sv8_zone_viticole_produit de l'API. */
export const sv8ZoneViticoleProduitHttp: Sv8ZoneViticoleProduitGateway = {
  list: () => http.get<Sv8ZoneViticoleProduit[]>("/sv8_zone_viticole_produit"),
  create: (input) => http.post<Sv8ZoneViticoleProduit>("/sv8_zone_viticole_produit", input),
  update: (id, input) => http.put<Sv8ZoneViticoleProduit>(`/sv8_zone_viticole_produit/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sv8_zone_viticole_produit/${encodeURIComponent(id)}`),
};
