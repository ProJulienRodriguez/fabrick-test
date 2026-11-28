import { http } from '../../../shared/api';
import type { Secteur } from '../model/secteur';
import type { SecteurGateway } from '../api/secteur.gateway';

/** Adaptateur HTTP du port : ressource /secteur de l'API. */
export const secteurHttp: SecteurGateway = {
  list: () => http.get<Secteur[]>("/secteur"),
  create: (input) => http.post<Secteur>("/secteur", input),
  update: (id, input) => http.put<Secteur>(`/secteur/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/secteur/${encodeURIComponent(id)}`),
};
