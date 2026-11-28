import { http } from '../../../shared/api';
import type { TypesDroits } from '../model/types-droits';
import type { TypesDroitsGateway } from '../api/types-droits.gateway';

/** Adaptateur HTTP du port : ressource /types_droits de l'API. */
export const typesDroitsHttp: TypesDroitsGateway = {
  list: () => http.get<TypesDroits[]>("/types_droits"),
  create: (input) => http.post<TypesDroits>("/types_droits", input),
  update: (id, input) => http.put<TypesDroits>(`/types_droits/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/types_droits/${encodeURIComponent(id)}`),
};
