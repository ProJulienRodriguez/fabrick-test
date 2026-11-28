import { http } from '../../../shared/api';
import type { Pays } from '../model/pays';
import type { PaysGateway } from '../api/pays.gateway';

/** Adaptateur HTTP du port : ressource /pays de l'API. */
export const paysHttp: PaysGateway = {
  list: () => http.get<Pays[]>("/pays"),
  create: (input) => http.post<Pays>("/pays", input),
  update: (id, input) => http.put<Pays>(`/pays/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/pays/${encodeURIComponent(id)}`),
};
