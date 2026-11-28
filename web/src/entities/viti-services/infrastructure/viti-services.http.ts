import { http } from '../../../shared/api';
import type { VitiServices } from '../model/viti-services';
import type { VitiServicesGateway } from '../api/viti-services.gateway';

/** Adaptateur HTTP du port : ressource /viti_services de l'API. */
export const vitiServicesHttp: VitiServicesGateway = {
  list: () => http.get<VitiServices[]>("/viti_services"),
  create: (input) => http.post<VitiServices>("/viti_services", input),
  update: (id, input) => http.put<VitiServices>(`/viti_services/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/viti_services/${encodeURIComponent(id)}`),
};
