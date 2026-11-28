import { http } from '../../../shared/api';
import type { ApportType } from '../model/apport-type';
import type { ApportTypeGateway } from '../api/apport-type.gateway';

/** Adaptateur HTTP du port : ressource /apport_type de l'API. */
export const apportTypeHttp: ApportTypeGateway = {
  list: () => http.get<ApportType[]>("/apport_type"),
  create: (input) => http.post<ApportType>("/apport_type", input),
  update: (id, input) => http.put<ApportType>(`/apport_type/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/apport_type/${encodeURIComponent(id)}`),
};
