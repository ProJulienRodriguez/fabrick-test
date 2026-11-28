import { http } from '../../../shared/api';
import type { OperationsLignesSupprimees } from '../model/operations-lignes-supprimees';
import type { OperationsLignesSupprimeesGateway } from '../api/operations-lignes-supprimees.gateway';

/** Adaptateur HTTP du port : ressource /operations_lignes_supprimees de l'API. */
export const operationsLignesSupprimeesHttp: OperationsLignesSupprimeesGateway = {
  list: () => http.get<OperationsLignesSupprimees[]>("/operations_lignes_supprimees"),
  create: (input) => http.post<OperationsLignesSupprimees>("/operations_lignes_supprimees", input),
  update: (id, input) => http.put<OperationsLignesSupprimees>(`/operations_lignes_supprimees/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/operations_lignes_supprimees/${encodeURIComponent(id)}`),
};
