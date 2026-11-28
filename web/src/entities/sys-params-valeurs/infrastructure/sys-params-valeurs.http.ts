import { http } from '../../../shared/api';
import type { SysParamsValeurs } from '../model/sys-params-valeurs';
import type { SysParamsValeursGateway } from '../api/sys-params-valeurs.gateway';

/** Adaptateur HTTP du port : ressource /sys_params_valeurs de l'API. */
export const sysParamsValeursHttp: SysParamsValeursGateway = {
  list: () => http.get<SysParamsValeurs[]>("/sys_params_valeurs"),
  create: (input) => http.post<SysParamsValeurs>("/sys_params_valeurs", input),
  update: (id, input) => http.put<SysParamsValeurs>(`/sys_params_valeurs/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_params_valeurs/${encodeURIComponent(id)}`),
};
