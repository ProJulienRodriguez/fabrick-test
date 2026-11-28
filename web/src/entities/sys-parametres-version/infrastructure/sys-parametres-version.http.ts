import { http } from '../../../shared/api';
import type { SysParametresVersion } from '../model/sys-parametres-version';
import type { SysParametresVersionGateway } from '../api/sys-parametres-version.gateway';

/** Adaptateur HTTP du port : ressource /sys_parametres_version de l'API. */
export const sysParametresVersionHttp: SysParametresVersionGateway = {
  list: () => http.get<SysParametresVersion[]>("/sys_parametres_version"),
  create: (input) => http.post<SysParametresVersion>("/sys_parametres_version", input),
  update: (id, input) => http.put<SysParametresVersion>(`/sys_parametres_version/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_parametres_version/${encodeURIComponent(id)}`),
};
