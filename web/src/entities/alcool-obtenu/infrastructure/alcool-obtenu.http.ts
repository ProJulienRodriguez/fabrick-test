import { http } from '../../../shared/api';
import type { AlcoolObtenu } from '../model/alcool-obtenu';
import type { AlcoolObtenuGateway } from '../api/alcool-obtenu.gateway';

/** Adaptateur HTTP du port : ressource /alcool_obtenu de l'API. */
export const alcoolObtenuHttp: AlcoolObtenuGateway = {
  list: () => http.get<AlcoolObtenu[]>("/alcool_obtenu"),
  create: (input) => http.post<AlcoolObtenu>("/alcool_obtenu", input),
  update: (id, input) => http.put<AlcoolObtenu>(`/alcool_obtenu/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/alcool_obtenu/${encodeURIComponent(id)}`),
};
