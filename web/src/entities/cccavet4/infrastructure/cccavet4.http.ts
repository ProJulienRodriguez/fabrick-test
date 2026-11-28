import { http } from '../../../shared/api';
import type { Cccavet4 } from '../model/cccavet4';
import type { Cccavet4Gateway } from '../api/cccavet4.gateway';

/** Adaptateur HTTP du port : ressource /cccavet4 de l'API. */
export const cccavet4Http: Cccavet4Gateway = {
  list: () => http.get<Cccavet4[]>("/cccavet4"),
  create: (input) => http.post<Cccavet4>("/cccavet4", input),
  update: (id, input) => http.put<Cccavet4>(`/cccavet4/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/cccavet4/${encodeURIComponent(id)}`),
};
