import { http } from '../../../shared/api';
import type { Contacts } from '../model/contacts';
import type { ContactsGateway } from '../api/contacts.gateway';

/** Adaptateur HTTP du port : ressource /contacts de l'API. */
export const contactsHttp: ContactsGateway = {
  list: () => http.get<Contacts[]>("/contacts"),
  create: (input) => http.post<Contacts>("/contacts", input),
  update: (id, input) => http.put<Contacts>(`/contacts/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/contacts/${encodeURIComponent(id)}`),
};
