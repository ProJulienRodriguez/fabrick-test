import { http } from '../../../shared/api';
import type { Banques } from '../model/banques';
import type { BanquesGateway } from '../api/banques.gateway';

/** Adaptateur HTTP du port : ressource /banques de l'API. */
export const banquesHttp: BanquesGateway = {
  list: () => http.get<Banques[]>("/banques"),
  get: (id) => http.get<Banques>(`/banques/${encodeURIComponent(id)}`),
  create: (input) => http.post<Banques>("/banques", input),
  update: (id, input) => http.put<Banques>(`/banques/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/banques/${encodeURIComponent(id)}`),
};
