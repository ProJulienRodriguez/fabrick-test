import { http } from '../../../shared/api';
import type { EmailingEntete } from '../model/emailing-entete';
import type { EmailingEnteteGateway } from '../api/emailing-entete.gateway';

/** Adaptateur HTTP du port : ressource /emailing_entete de l'API. */
export const emailingEnteteHttp: EmailingEnteteGateway = {
  list: () => http.get<EmailingEntete[]>("/emailing_entete"),
  create: (input) => http.post<EmailingEntete>("/emailing_entete", input),
  update: (id, input) => http.put<EmailingEntete>(`/emailing_entete/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/emailing_entete/${encodeURIComponent(id)}`),
};
