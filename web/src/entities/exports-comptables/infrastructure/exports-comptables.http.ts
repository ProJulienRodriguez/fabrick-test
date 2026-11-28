import { http } from '../../../shared/api';
import type { ExportsComptables } from '../model/exports-comptables';
import type { ExportsComptablesGateway } from '../api/exports-comptables.gateway';

/** Adaptateur HTTP du port : ressource /exports_comptables de l'API. */
export const exportsComptablesHttp: ExportsComptablesGateway = {
  list: () => http.get<ExportsComptables[]>("/exports_comptables"),
  create: (input) => http.post<ExportsComptables>("/exports_comptables", input),
  update: (id, input) => http.put<ExportsComptables>(`/exports_comptables/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/exports_comptables/${encodeURIComponent(id)}`),
};
