import { http } from '../../../shared/api';
import type { EtatFragrimerDetail } from '../model/etat-fragrimer-detail';
import type { EtatFragrimerDetailGateway } from '../api/etat-fragrimer-detail.gateway';

/** Adaptateur HTTP du port : ressource /etat_fragrimer_detail de l'API. */
export const etatFragrimerDetailHttp: EtatFragrimerDetailGateway = {
  list: () => http.get<EtatFragrimerDetail[]>("/etat_fragrimer_detail"),
  create: (input) => http.post<EtatFragrimerDetail>("/etat_fragrimer_detail", input),
  update: (id, input) => http.put<EtatFragrimerDetail>(`/etat_fragrimer_detail/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/etat_fragrimer_detail/${encodeURIComponent(id)}`),
};
