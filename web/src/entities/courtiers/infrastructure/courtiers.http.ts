import { http } from '../../../shared/api';
import type { Courtiers } from '../model/courtiers';
import type { CourtiersGateway } from '../api/courtiers.gateway';

/** Adaptateur HTTP du port : ressource /courtiers de l'API. */
export const courtiersHttp: CourtiersGateway = {
  list: () => http.get<Courtiers[]>("/courtiers"),
  create: (input) => http.post<Courtiers>("/courtiers", input),
  update: (id, input) => http.put<Courtiers>(`/courtiers/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/courtiers/${encodeURIComponent(id)}`),
};
