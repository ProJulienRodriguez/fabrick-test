import { http } from '../../../shared/api';
import type { ApportTransfert } from '../model/apport-transfert';
import type { ApportTransfertGateway } from '../api/apport-transfert.gateway';

/** Adaptateur HTTP du port : ressource /apport_transfert de l'API. */
export const apportTransfertHttp: ApportTransfertGateway = {
  list: () => http.get<ApportTransfert[]>("/apport_transfert"),
  create: (input) => http.post<ApportTransfert>("/apport_transfert", input),
  update: (id, input) => http.put<ApportTransfert>(`/apport_transfert/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/apport_transfert/${encodeURIComponent(id)}`),
};
