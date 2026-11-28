import { http } from '../../../shared/api';
import type { OperationsEntetesSupprimees } from '../model/operations-entetes-supprimees';
import type { OperationsEntetesSupprimeesGateway } from '../api/operations-entetes-supprimees.gateway';

/** Adaptateur HTTP du port : ressource /operations_entetes_supprimees de l'API. */
export const operationsEntetesSupprimeesHttp: OperationsEntetesSupprimeesGateway = {
  list: () => http.get<OperationsEntetesSupprimees[]>("/operations_entetes_supprimees"),
  create: (input) => http.post<OperationsEntetesSupprimees>("/operations_entetes_supprimees", input),
  update: (id, input) => http.put<OperationsEntetesSupprimees>(`/operations_entetes_supprimees/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/operations_entetes_supprimees/${encodeURIComponent(id)}`),
};
