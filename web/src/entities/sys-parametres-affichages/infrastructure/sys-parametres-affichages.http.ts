import { http } from '../../../shared/api';
import type { SysParametresAffichages } from '../model/sys-parametres-affichages';
import type { SysParametresAffichagesGateway } from '../api/sys-parametres-affichages.gateway';

/** Adaptateur HTTP du port : ressource /sys_parametres_affichages de l'API. */
export const sysParametresAffichagesHttp: SysParametresAffichagesGateway = {
  list: () => http.get<SysParametresAffichages[]>("/sys_parametres_affichages"),
  create: (input) => http.post<SysParametresAffichages>("/sys_parametres_affichages", input),
  update: (id, input) => http.put<SysParametresAffichages>(`/sys_parametres_affichages/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_parametres_affichages/${encodeURIComponent(id)}`),
};
