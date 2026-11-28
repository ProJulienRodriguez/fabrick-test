import { http } from '../../../shared/api';
import type { Transporteurs } from '../model/transporteurs';
import type { TransporteursGateway } from '../api/transporteurs.gateway';

/** Adaptateur HTTP du port : ressource /transporteurs de l'API. */
export const transporteursHttp: TransporteursGateway = {
  list: () => http.get<Transporteurs[]>("/transporteurs"),
  create: (input) => http.post<Transporteurs>("/transporteurs", input),
  update: (id, input) => http.put<Transporteurs>(`/transporteurs/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/transporteurs/${encodeURIComponent(id)}`),
};
