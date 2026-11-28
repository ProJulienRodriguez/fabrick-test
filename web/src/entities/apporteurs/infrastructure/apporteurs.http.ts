import { http } from '../../../shared/api';
import type { Apporteurs } from '../model/apporteurs';
import type { ApporteursGateway } from '../api/apporteurs.gateway';

/** Adaptateur HTTP du port : ressource /apporteurs de l'API. */
export const apporteursHttp: ApporteursGateway = {
  list: () => http.get<Apporteurs[]>("/apporteurs"),
  create: (input) => http.post<Apporteurs>("/apporteurs", input),
  update: (id, input) => http.put<Apporteurs>(`/apporteurs/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/apporteurs/${encodeURIComponent(id)}`),
};
