import { http } from '../../../shared/api';
import type { TypeApporteur } from '../model/type-apporteur';
import type { TypeApporteurGateway } from '../api/type-apporteur.gateway';

/** Adaptateur HTTP du port : ressource /type_apporteur de l'API. */
export const typeApporteurHttp: TypeApporteurGateway = {
  list: () => http.get<TypeApporteur[]>("/type_apporteur"),
  create: (input) => http.post<TypeApporteur>("/type_apporteur", input),
  update: (id, input) => http.put<TypeApporteur>(`/type_apporteur/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/type_apporteur/${encodeURIComponent(id)}`),
};
