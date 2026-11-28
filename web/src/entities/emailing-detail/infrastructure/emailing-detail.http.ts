import { http } from '../../../shared/api';
import type { EmailingDetail } from '../model/emailing-detail';
import type { EmailingDetailGateway } from '../api/emailing-detail.gateway';

/** Adaptateur HTTP du port : ressource /emailing_detail de l'API. */
export const emailingDetailHttp: EmailingDetailGateway = {
  list: () => http.get<EmailingDetail[]>("/emailing_detail"),
  create: (input) => http.post<EmailingDetail>("/emailing_detail", input),
  update: (id, input) => http.put<EmailingDetail>(`/emailing_detail/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/emailing_detail/${encodeURIComponent(id)}`),
};
