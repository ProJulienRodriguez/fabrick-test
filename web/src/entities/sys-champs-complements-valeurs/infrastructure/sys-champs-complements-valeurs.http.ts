import { http } from '../../../shared/api';
import type { SysChampsComplementsValeurs } from '../model/sys-champs-complements-valeurs';
import type { SysChampsComplementsValeursGateway } from '../api/sys-champs-complements-valeurs.gateway';

/** Adaptateur HTTP du port : ressource /sys_champs_complements_valeurs de l'API. */
export const sysChampsComplementsValeursHttp: SysChampsComplementsValeursGateway = {
  list: () => http.get<SysChampsComplementsValeurs[]>("/sys_champs_complements_valeurs"),
  create: (input) => http.post<SysChampsComplementsValeurs>("/sys_champs_complements_valeurs", input),
  update: (id, input) => http.put<SysChampsComplementsValeurs>(`/sys_champs_complements_valeurs/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_champs_complements_valeurs/${encodeURIComponent(id)}`),
};
