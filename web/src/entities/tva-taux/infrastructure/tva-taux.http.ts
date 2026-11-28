import { http } from '../../../shared/api';
import type { TvaTaux } from '../model/tva-taux';
import type { TvaTauxGateway } from '../api/tva-taux.gateway';

/** Adaptateur HTTP du port : ressource /tva_taux de l'API. */
export const tvaTauxHttp: TvaTauxGateway = {
  list: () => http.get<TvaTaux[]>("/tva_taux"),
  create: (input) => http.post<TvaTaux>("/tva_taux", input),
  update: (id, input) => http.put<TvaTaux>(`/tva_taux/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/tva_taux/${encodeURIComponent(id)}`),
};
