import { http } from '../../../shared/api';
import type { SysParametresAffichagesDefaut } from '../model/sys-parametres-affichages-defaut';
import type { SysParametresAffichagesDefautGateway } from '../api/sys-parametres-affichages-defaut.gateway';

/** Adaptateur HTTP du port : ressource /sys_parametres_affichages_defaut de l'API. */
export const sysParametresAffichagesDefautHttp: SysParametresAffichagesDefautGateway = {
  list: () => http.get<SysParametresAffichagesDefaut[]>("/sys_parametres_affichages_defaut"),
  create: (input) => http.post<SysParametresAffichagesDefaut>("/sys_parametres_affichages_defaut", input),
  update: (id, input) => http.put<SysParametresAffichagesDefaut>(`/sys_parametres_affichages_defaut/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_parametres_affichages_defaut/${encodeURIComponent(id)}`),
};
