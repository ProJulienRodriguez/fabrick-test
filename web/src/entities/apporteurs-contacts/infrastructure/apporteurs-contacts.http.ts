import { http } from '../../../shared/api';
import type { ApporteursContacts } from '../model/apporteurs-contacts';
import type { ApporteursContactsGateway } from '../api/apporteurs-contacts.gateway';

/** Adaptateur HTTP du port : ressource /apporteurs_contacts de l'API. */
export const apporteursContactsHttp: ApporteursContactsGateway = {
  list: () => http.get<ApporteursContacts[]>("/apporteurs_contacts"),
  create: (input) => http.post<ApporteursContacts>("/apporteurs_contacts", input),
  update: (id, input) => http.put<ApporteursContacts>(`/apporteurs_contacts/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/apporteurs_contacts/${encodeURIComponent(id)}`),
};
