import { http } from '../../../shared/api';
import type { DistillerieApporteuse } from '../model/distillerie-apporteuse';
import type { DistillerieApporteuseGateway } from '../api/distillerie-apporteuse.gateway';

/** Adaptateur HTTP du port : ressource /distillerie_apporteuse de l'API. */
export const distillerieApporteuseHttp: DistillerieApporteuseGateway = {
  list: () => http.get<DistillerieApporteuse[]>("/distillerie_apporteuse"),
  create: (input) => http.post<DistillerieApporteuse>("/distillerie_apporteuse", input),
  update: (id, input) => http.put<DistillerieApporteuse>(`/distillerie_apporteuse/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/distillerie_apporteuse/${encodeURIComponent(id)}`),
};
