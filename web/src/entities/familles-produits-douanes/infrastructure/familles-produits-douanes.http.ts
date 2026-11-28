import { http } from '../../../shared/api';
import type { FamillesProduitsDouanes } from '../model/familles-produits-douanes';
import type { FamillesProduitsDouanesGateway } from '../api/familles-produits-douanes.gateway';

/** Adaptateur HTTP du port : ressource /familles_produits_douanes de l'API. */
export const famillesProduitsDouanesHttp: FamillesProduitsDouanesGateway = {
  list: () => http.get<FamillesProduitsDouanes[]>("/familles_produits_douanes"),
  create: (input) => http.post<FamillesProduitsDouanes>("/familles_produits_douanes", input),
  update: (id, input) => http.put<FamillesProduitsDouanes>(`/familles_produits_douanes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/familles_produits_douanes/${encodeURIComponent(id)}`),
};
