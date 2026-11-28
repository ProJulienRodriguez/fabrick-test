import { http } from '../../../shared/api';
import type { Societe } from '../model/societe';
import type { SocieteGateway } from '../api/societe.gateway';

/** Adaptateur HTTP du port : ressource /societe de l'API. */
export const societeHttp: SocieteGateway = {
  list: () => http.get<Societe[]>("/societe"),
  create: (input) => http.post<Societe>("/societe", input),
  update: (id, input) => http.put<Societe>(`/societe/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/societe/${encodeURIComponent(id)}`),
};
