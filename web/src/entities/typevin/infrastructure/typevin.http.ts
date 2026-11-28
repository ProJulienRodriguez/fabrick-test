import { http } from '../../../shared/api';
import type { Typevin } from '../model/typevin';
import type { TypevinGateway } from '../api/typevin.gateway';

/** Adaptateur HTTP du port : ressource /typevin de l'API. */
export const typevinHttp: TypevinGateway = {
  list: () => http.get<Typevin[]>("/typevin"),
  create: (input) => http.post<Typevin>("/typevin", input),
  update: (id, input) => http.put<Typevin>(`/typevin/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/typevin/${encodeURIComponent(id)}`),
};
