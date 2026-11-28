import { http } from '../../../shared/api';
import type { Compteurs } from '../model/compteurs';
import type { CompteursGateway } from '../api/compteurs.gateway';

/** Adaptateur HTTP du port : ressource /compteurs de l'API. */
export const compteursHttp: CompteursGateway = {
  list: () => http.get<Compteurs[]>("/compteurs"),
  create: (input) => http.post<Compteurs>("/compteurs", input),
  update: (id, input) => http.put<Compteurs>(`/compteurs/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/compteurs/${encodeURIComponent(id)}`),
};
