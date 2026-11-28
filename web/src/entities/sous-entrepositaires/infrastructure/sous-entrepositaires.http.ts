import { http } from '../../../shared/api';
import type { SousEntrepositaires } from '../model/sous-entrepositaires';
import type { SousEntrepositairesGateway } from '../api/sous-entrepositaires.gateway';

/** Adaptateur HTTP du port : ressource /sous_entrepositaires de l'API. */
export const sousEntrepositairesHttp: SousEntrepositairesGateway = {
  list: () => http.get<SousEntrepositaires[]>("/sous_entrepositaires"),
  create: (input) => http.post<SousEntrepositaires>("/sous_entrepositaires", input),
  update: (id, input) => http.put<SousEntrepositaires>(`/sous_entrepositaires/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sous_entrepositaires/${encodeURIComponent(id)}`),
};
