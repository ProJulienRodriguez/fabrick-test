import { http } from '../../../shared/api';
import type { VitiCommunes } from '../model/viti-communes';
import type { VitiCommunesGateway } from '../api/viti-communes.gateway';

/** Adaptateur HTTP du port : ressource /viti_communes de l'API. */
export const vitiCommunesHttp: VitiCommunesGateway = {
  list: () => http.get<VitiCommunes[]>("/viti_communes"),
  create: (input) => http.post<VitiCommunes>("/viti_communes", input),
  update: (id, input) => http.put<VitiCommunes>(`/viti_communes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/viti_communes/${encodeURIComponent(id)}`),
};
