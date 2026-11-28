import { http } from '../../../shared/api';
import type { OperationsEntetes } from '../model/operations-entetes';
import type { OperationsEntetesGateway } from '../api/operations-entetes.gateway';

/** Adaptateur HTTP du port : ressource /operations_entetes de l'API. */
export const operationsEntetesHttp: OperationsEntetesGateway = {
  list: () => http.get<OperationsEntetes[]>("/operations_entetes"),
  create: (input) => http.post<OperationsEntetes>("/operations_entetes", input),
  update: (id, input) => http.put<OperationsEntetes>(`/operations_entetes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/operations_entetes/${encodeURIComponent(id)}`),
};
