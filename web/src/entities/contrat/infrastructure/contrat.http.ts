import { http } from '../../../shared/api';
import type { Contrat } from '../model/contrat';
import type { ContratGateway } from '../api/contrat.gateway';

/** Adaptateur HTTP du port : ressource /contrat de l'API. */
export const contratHttp: ContratGateway = {
  list: () => http.get<Contrat[]>("/contrat"),
  create: (input) => http.post<Contrat>("/contrat", input),
  update: (id, input) => http.put<Contrat>(`/contrat/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/contrat/${encodeURIComponent(id)}`),
};
