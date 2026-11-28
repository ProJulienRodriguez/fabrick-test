import { http } from '../../../shared/api';
import type { ApportFamille } from '../model/apport-famille';
import type { ApportFamilleGateway } from '../api/apport-famille.gateway';

/** Adaptateur HTTP du port : ressource /apport_famille de l'API. */
export const apportFamilleHttp: ApportFamilleGateway = {
  list: () => http.get<ApportFamille[]>("/apport_famille"),
  create: (input) => http.post<ApportFamille>("/apport_famille", input),
  update: (id, input) => http.put<ApportFamille>(`/apport_famille/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/apport_famille/${encodeURIComponent(id)}`),
};
