import { http } from '../../../shared/api';
import type { ProduitsDouanes } from '../model/produits-douanes';
import type { ProduitsDouanesGateway } from '../api/produits-douanes.gateway';

/** Adaptateur HTTP du port : ressource /produits_douanes de l'API. */
export const produitsDouanesHttp: ProduitsDouanesGateway = {
  list: () => http.get<ProduitsDouanes[]>("/produits_douanes"),
  create: (input) => http.post<ProduitsDouanes>("/produits_douanes", input),
  update: (id, input) => http.put<ProduitsDouanes>(`/produits_douanes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/produits_douanes/${encodeURIComponent(id)}`),
};
