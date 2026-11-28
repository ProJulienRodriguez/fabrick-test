import { http } from '../../../shared/api';
import type { VitiRecettesDouanes } from '../model/viti-recettes-douanes';
import type { VitiRecettesDouanesGateway } from '../api/viti-recettes-douanes.gateway';

/** Adaptateur HTTP du port : ressource /viti_recettes_douanes de l'API. */
export const vitiRecettesDouanesHttp: VitiRecettesDouanesGateway = {
  list: () => http.get<VitiRecettesDouanes[]>("/viti_recettes_douanes"),
  create: (input) => http.post<VitiRecettesDouanes>("/viti_recettes_douanes", input),
  update: (id, input) => http.put<VitiRecettesDouanes>(`/viti_recettes_douanes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/viti_recettes_douanes/${encodeURIComponent(id)}`),
};
