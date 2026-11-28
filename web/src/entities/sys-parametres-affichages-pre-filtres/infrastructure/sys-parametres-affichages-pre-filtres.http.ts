import { http } from '../../../shared/api';
import type { SysParametresAffichagesPreFiltres } from '../model/sys-parametres-affichages-pre-filtres';
import type { SysParametresAffichagesPreFiltresGateway } from '../api/sys-parametres-affichages-pre-filtres.gateway';

/** Adaptateur HTTP du port : ressource /sys_parametres_affichages_pre_filtres de l'API. */
export const sysParametresAffichagesPreFiltresHttp: SysParametresAffichagesPreFiltresGateway = {
  list: () => http.get<SysParametresAffichagesPreFiltres[]>("/sys_parametres_affichages_pre_filtres"),
  create: (input) => http.post<SysParametresAffichagesPreFiltres>("/sys_parametres_affichages_pre_filtres", input),
  update: (id, input) => http.put<SysParametresAffichagesPreFiltres>(`/sys_parametres_affichages_pre_filtres/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_parametres_affichages_pre_filtres/${encodeURIComponent(id)}`),
};
