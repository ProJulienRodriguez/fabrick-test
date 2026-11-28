import { http } from '../../../shared/api';
import type { SitesDistilleries } from '../model/sites-distilleries';
import type { SitesDistilleriesGateway } from '../api/sites-distilleries.gateway';

/** Adaptateur HTTP du port : ressource /sites_distilleries de l'API. */
export const sitesDistilleriesHttp: SitesDistilleriesGateway = {
  list: () => http.get<SitesDistilleries[]>("/sites_distilleries"),
  create: (input) => http.post<SitesDistilleries>("/sites_distilleries", input),
  update: (id, input) => http.put<SitesDistilleries>(`/sites_distilleries/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sites_distilleries/${encodeURIComponent(id)}`),
};
