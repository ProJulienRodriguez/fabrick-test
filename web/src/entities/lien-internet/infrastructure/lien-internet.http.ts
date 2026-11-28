import { http } from '../../../shared/api';
import type { LienInternet } from '../model/lien-internet';
import type { LienInternetGateway } from '../api/lien-internet.gateway';

/** Adaptateur HTTP du port : ressource /lien_internet de l'API. */
export const lienInternetHttp: LienInternetGateway = {
  list: () => http.get<LienInternet[]>("/lien_internet"),
  create: (input) => http.post<LienInternet>("/lien_internet", input),
  update: (id, input) => http.put<LienInternet>(`/lien_internet/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/lien_internet/${encodeURIComponent(id)}`),
};
