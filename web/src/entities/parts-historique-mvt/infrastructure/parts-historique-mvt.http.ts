import { http } from '../../../shared/api';
import type { PartsHistoriqueMvt } from '../model/parts-historique-mvt';
import type { PartsHistoriqueMvtGateway } from '../api/parts-historique-mvt.gateway';

/** Adaptateur HTTP du port : ressource /parts_historique_mvt de l'API. */
export const partsHistoriqueMvtHttp: PartsHistoriqueMvtGateway = {
  list: () => http.get<PartsHistoriqueMvt[]>("/parts_historique_mvt"),
  create: (input) => http.post<PartsHistoriqueMvt>("/parts_historique_mvt", input),
  update: (id, input) => http.put<PartsHistoriqueMvt>(`/parts_historique_mvt/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/parts_historique_mvt/${encodeURIComponent(id)}`),
};
