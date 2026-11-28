import { http } from '../../../shared/api';
import type { Apports } from '../model/apports';
import type { ApportsGateway } from '../api/apports.gateway';

/** Adaptateur HTTP du port : ressource /apports de l'API. */
export const apportsHttp: ApportsGateway = {
  list: () => http.get<Apports[]>("/apports"),
  create: (input) => http.post<Apports>("/apports", input),
  update: (id, input) => http.put<Apports>(`/apports/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/apports/${encodeURIComponent(id)}`),
};
