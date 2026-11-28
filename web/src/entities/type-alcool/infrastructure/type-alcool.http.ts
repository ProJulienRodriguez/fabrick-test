import { http } from '../../../shared/api';
import type { TypeAlcool } from '../model/type-alcool';
import type { TypeAlcoolGateway } from '../api/type-alcool.gateway';

/** Adaptateur HTTP du port : ressource /type_alcool de l'API. */
export const typeAlcoolHttp: TypeAlcoolGateway = {
  list: () => http.get<TypeAlcool[]>("/type_alcool"),
  create: (input) => http.post<TypeAlcool>("/type_alcool", input),
  update: (id, input) => http.put<TypeAlcool>(`/type_alcool/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/type_alcool/${encodeURIComponent(id)}`),
};
