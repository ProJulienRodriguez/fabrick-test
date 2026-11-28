import { http } from '../../../shared/api';
import type { Campagnes } from '../model/campagnes';
import type { CampagnesGateway } from '../api/campagnes.gateway';

/** Adaptateur HTTP du port : ressource /campagnes de l'API. */
export const campagnesHttp: CampagnesGateway = {
  list: () => http.get<Campagnes[]>("/campagnes"),
  create: (input) => http.post<Campagnes>("/campagnes", input),
  update: (id, input) => http.put<Campagnes>(`/campagnes/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/campagnes/${encodeURIComponent(id)}`),
};
