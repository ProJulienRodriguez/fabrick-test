import { http } from '../../../shared/api';
import type { Fournisseurs } from '../model/fournisseurs';
import type { FournisseursGateway } from '../api/fournisseurs.gateway';

/** Adaptateur HTTP du port : ressource /fournisseurs de l'API. */
export const fournisseursHttp: FournisseursGateway = {
  list: () => http.get<Fournisseurs[]>("/fournisseurs"),
  create: (input) => http.post<Fournisseurs>("/fournisseurs", input),
  update: (id, input) => http.put<Fournisseurs>(`/fournisseurs/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/fournisseurs/${encodeURIComponent(id)}`),
};
