import { http } from '../../../shared/api';
import type { Virements } from '../model/virements';
import type { VirementsGateway } from '../api/virements.gateway';

/** Adaptateur HTTP du port : ressource /virements de l'API. */
export const virementsHttp: VirementsGateway = {
  list: () => http.get<Virements[]>("/virements"),
  create: (input) => http.post<Virements>("/virements", input),
  update: (id, input) => http.put<Virements>(`/virements/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/virements/${encodeURIComponent(id)}`),
};
