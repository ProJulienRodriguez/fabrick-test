import { http } from '../../../shared/api';
import type { PrefacturesLignes } from '../model/prefactures-lignes';
import type { PrefacturesLignesGateway } from '../api/prefactures-lignes.gateway';

/** Adaptateur HTTP du port : ressource /prefactures_lignes de l'API. */
export const prefacturesLignesHttp: PrefacturesLignesGateway = {
  list: () => http.get<PrefacturesLignes[]>("/prefactures_lignes"),
  create: (input) => http.post<PrefacturesLignes>("/prefactures_lignes", input),
  update: (id, input) => http.put<PrefacturesLignes>(`/prefactures_lignes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/prefactures_lignes/${encodeURIComponent(id)}`),
};
