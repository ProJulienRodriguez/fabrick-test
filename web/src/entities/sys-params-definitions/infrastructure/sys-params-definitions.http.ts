import { http } from '../../../shared/api';
import type { SysParamsDefinitions } from '../model/sys-params-definitions';
import type { SysParamsDefinitionsGateway } from '../api/sys-params-definitions.gateway';

/** Adaptateur HTTP du port : ressource /sys_params_definitions de l'API. */
export const sysParamsDefinitionsHttp: SysParamsDefinitionsGateway = {
  list: () => http.get<SysParamsDefinitions[]>("/sys_params_definitions"),
  create: (input) => http.post<SysParamsDefinitions>("/sys_params_definitions", input),
  update: (id, input) => http.put<SysParamsDefinitions>(`/sys_params_definitions/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_params_definitions/${encodeURIComponent(id)}`),
};
