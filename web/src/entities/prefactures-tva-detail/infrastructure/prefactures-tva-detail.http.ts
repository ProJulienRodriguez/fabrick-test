import { http } from '../../../shared/api';
import type { PrefacturesTvaDetail } from '../model/prefactures-tva-detail';
import type { PrefacturesTvaDetailGateway } from '../api/prefactures-tva-detail.gateway';

/** Adaptateur HTTP du port : ressource /prefactures_tva_detail de l'API. */
export const prefacturesTvaDetailHttp: PrefacturesTvaDetailGateway = {
  list: () => http.get<PrefacturesTvaDetail[]>("/prefactures_tva_detail"),
  create: (input) => http.post<PrefacturesTvaDetail>("/prefactures_tva_detail", input),
  update: (id, input) => http.put<PrefacturesTvaDetail>(`/prefactures_tva_detail/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/prefactures_tva_detail/${encodeURIComponent(id)}`),
};
