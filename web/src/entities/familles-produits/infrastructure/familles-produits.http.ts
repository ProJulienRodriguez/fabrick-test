import { http } from '../../../shared/api';
import type { FamillesProduits } from '../model/familles-produits';
import type { FamillesProduitsGateway } from '../api/familles-produits.gateway';

/** Adaptateur HTTP du port : ressource /familles_produits de l'API. */
export const famillesProduitsHttp: FamillesProduitsGateway = {
  list: () => http.get<FamillesProduits[]>("/familles_produits"),
  create: (input) => http.post<FamillesProduits>("/familles_produits", input),
  update: (id, input) => http.put<FamillesProduits>(`/familles_produits/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/familles_produits/${encodeURIComponent(id)}`),
};
