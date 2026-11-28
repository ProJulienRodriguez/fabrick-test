import { http } from '../../../shared/api';
import type { HistoBonification } from '../model/histo-bonification';
import type { HistoBonificationGateway } from '../api/histo-bonification.gateway';

/** Adaptateur HTTP du port : ressource /histo_bonification de l'API. */
export const histoBonificationHttp: HistoBonificationGateway = {
  list: () => http.get<HistoBonification[]>("/histo_bonification"),
  create: (input) => http.post<HistoBonification>("/histo_bonification", input),
  update: (id, input) => http.put<HistoBonification>(`/histo_bonification/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/histo_bonification/${encodeURIComponent(id)}`),
};
