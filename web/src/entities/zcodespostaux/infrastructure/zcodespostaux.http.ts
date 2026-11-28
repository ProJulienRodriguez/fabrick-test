import { http } from '../../../shared/api';
import type { Zcodespostaux } from '../model/zcodespostaux';
import type { ZcodespostauxGateway } from '../api/zcodespostaux.gateway';

/** Adaptateur HTTP du port : ressource /zcodespostaux de l'API. */
export const zcodespostauxHttp: ZcodespostauxGateway = {
  list: () => http.get<Zcodespostaux[]>("/zcodespostaux"),
  create: (input) => http.post<Zcodespostaux>("/zcodespostaux", input),
  update: (id, input) => http.put<Zcodespostaux>(`/zcodespostaux/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/zcodespostaux/${encodeURIComponent(id)}`),
};
