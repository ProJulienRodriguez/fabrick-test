import { http } from '../../../shared/api';
import type { ApporteursContacts } from '../model/apporteurs-contacts';
import type { ApporteursContactsGateway } from '../api/apporteurs-contacts.gateway';

const chemin = (id: string) => `/apporteurs_contacts/${encodeURIComponent(id)}`;

/** Adaptateur HTTP du port : ressource /apporteurs_contacts de l'API et ses cas d'usage (CONTRAT-LOT.md). */
export const apporteursContactsHttp: ApporteursContactsGateway = {
  list: () => http.get<ApporteursContacts[]>("/apporteurs_contacts"),
  create: (input) => http.post<ApporteursContacts>("/apporteurs_contacts", input),
  update: (id, input) => http.put<ApporteursContacts>(chemin(id), input),
  remove: (id) => http.remove(chemin(id)),
  deLApporteur: async (idApporteur) => {
    const parametres = new URLSearchParams({ IDAPPORTEURS: String(idApporteur) });
    return (await http.get<{ elements: ApporteursContacts[] }>(`/apporteurs_contacts/page?${parametres.toString()}`)).elements;
  },
  associer: async (idApporteur, idContacts) =>
    (await http.post<{ elements: ApporteursContacts[] }>('/apporteurs_contacts/associer', { IDAPPORTEURS: idApporteur, IDCONTACTS: idContacts })).elements,
  supprimer: (id) => http.post<void>(`${chemin(id)}/supprimer?confirme=true`, {}),
};
