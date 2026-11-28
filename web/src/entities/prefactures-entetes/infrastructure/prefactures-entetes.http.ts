import { http } from '../../../shared/api';
import type { PrefacturesEntetes } from '../model/prefactures-entetes';
import type { PrefacturesEntetesGateway } from '../api/prefactures-entetes.gateway';

/** Adaptateur HTTP du port : ressource /prefactures_entetes de l'API. */
export const prefacturesEntetesHttp: PrefacturesEntetesGateway = {
  list: () => http.get<PrefacturesEntetes[]>("/prefactures_entetes"),
  create: (input) => http.post<PrefacturesEntetes>("/prefactures_entetes", input),
  update: (id, input) => http.put<PrefacturesEntetes>(`/prefactures_entetes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/prefactures_entetes/${encodeURIComponent(id)}`),
};
