import { http } from '../../../shared/api';
import type { SysCompteurJDB } from '../model/sys-compteurjdb';
import type { SysCompteurJDBGateway } from '../api/sys-compteurjdb.gateway';

/** Adaptateur HTTP du port : ressource /sys_compteurjdb de l'API. */
export const sysCompteurJDBHttp: SysCompteurJDBGateway = {
  list: () => http.get<SysCompteurJDB[]>("/sys_compteurjdb"),
  create: (input) => http.post<SysCompteurJDB>("/sys_compteurjdb", input),
  update: (id, input) => http.put<SysCompteurJDB>(`/sys_compteurjdb/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_compteurjdb/${encodeURIComponent(id)}`),
};
