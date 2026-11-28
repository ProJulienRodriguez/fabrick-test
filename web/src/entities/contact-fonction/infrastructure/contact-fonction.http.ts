import { http } from '../../../shared/api';
import type { ContactFonction } from '../model/contact-fonction';
import type { ContactFonctionGateway } from '../api/contact-fonction.gateway';

/** Adaptateur HTTP du port : ressource /contact_fonction de l'API. */
export const contactFonctionHttp: ContactFonctionGateway = {
  list: () => http.get<ContactFonction[]>("/contact_fonction"),
  create: (input) => http.post<ContactFonction>("/contact_fonction", input),
  update: (id, input) => http.put<ContactFonction>(`/contact_fonction/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/contact_fonction/${encodeURIComponent(id)}`),
};
