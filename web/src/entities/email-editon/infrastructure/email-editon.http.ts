import { http } from '../../../shared/api';
import type { EmailEditon } from '../model/email-editon';
import type { EmailEditonGateway } from '../api/email-editon.gateway';

/** Adaptateur HTTP du port : ressource /email_editon de l'API. */
export const emailEditonHttp: EmailEditonGateway = {
  list: () => http.get<EmailEditon[]>("/email_editon"),
  create: (input) => http.post<EmailEditon>("/email_editon", input),
  update: (id, input) => http.put<EmailEditon>(`/email_editon/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/email_editon/${encodeURIComponent(id)}`),
  ecrire: (input) => http.post<EmailEditon>("/email_editon/ecrire", input),
};
