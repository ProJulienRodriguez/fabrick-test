import { http } from '../../../shared/api';
import type { OperationsLignes } from '../model/operations-lignes';
import type { OperationsLignesGateway } from '../api/operations-lignes.gateway';

/** Adaptateur HTTP du port : ressource /operations_lignes de l'API. */
export const operationsLignesHttp: OperationsLignesGateway = {
  list: () => http.get<OperationsLignes[]>("/operations_lignes"),
  create: (input) => http.post<OperationsLignes>("/operations_lignes", input),
  update: (id, input) => http.put<OperationsLignes>(`/operations_lignes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/operations_lignes/${encodeURIComponent(id)}`),
};
