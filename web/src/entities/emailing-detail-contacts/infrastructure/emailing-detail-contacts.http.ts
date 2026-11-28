import { http } from '../../../shared/api';
import type { EmailingDetailContacts } from '../model/emailing-detail-contacts';
import type { EmailingDetailContactsGateway } from '../api/emailing-detail-contacts.gateway';

/** Adaptateur HTTP du port : ressource /emailing_detail_contacts de l'API. */
export const emailingDetailContactsHttp: EmailingDetailContactsGateway = {
  list: () => http.get<EmailingDetailContacts[]>("/emailing_detail_contacts"),
  create: (input) => http.post<EmailingDetailContacts>("/emailing_detail_contacts", input),
  update: (id, input) => http.put<EmailingDetailContacts>(`/emailing_detail_contacts/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/emailing_detail_contacts/${encodeURIComponent(id)}`),
};
