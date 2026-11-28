import { http } from '../../../shared/api';
import type { Produits } from '../model/produits';
import type { ProduitsGateway } from '../api/produits.gateway';

/** Adaptateur HTTP du port : ressource /produits de l'API. */
export const produitsHttp: ProduitsGateway = {
  list: () => http.get<Produits[]>("/produits"),
  create: (input) => http.post<Produits>("/produits", input),
  update: (id, input) => http.put<Produits>(`/produits/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/produits/${encodeURIComponent(id)}`),
};
