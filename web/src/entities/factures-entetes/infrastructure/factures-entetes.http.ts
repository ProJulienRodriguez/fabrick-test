import { http } from '../../../shared/api';
import type { FacturesEntetes } from '../model/factures-entetes';
import type { FacturesEntetesGateway } from '../api/factures-entetes.gateway';

/** Adaptateur HTTP du port : ressource /factures_entetes de l'API. */
export const facturesEntetesHttp: FacturesEntetesGateway = {
  list: () => http.get<FacturesEntetes[]>("/factures_entetes"),
  create: (input) => http.post<FacturesEntetes>("/factures_entetes", input),
  update: (id, input) => http.put<FacturesEntetes>(`/factures_entetes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/factures_entetes/${encodeURIComponent(id)}`),
};
