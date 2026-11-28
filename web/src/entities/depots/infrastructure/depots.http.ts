import { http } from '../../../shared/api';
import type { Depots } from '../model/depots';
import type { DepotsGateway } from '../api/depots.gateway';

/** Adaptateur HTTP du port : ressource /depots de l'API. */
export const depotsHttp: DepotsGateway = {
  list: () => http.get<Depots[]>("/depots"),
  create: (input) => http.post<Depots>("/depots", input),
  update: (id, input) => http.put<Depots>(`/depots/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/depots/${encodeURIComponent(id)}`),
};
