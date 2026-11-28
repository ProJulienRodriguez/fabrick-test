import { http } from '../../../shared/api';
import type { SysChampsComplementsDefinition } from '../model/sys-champs-complements-definition';
import type { SysChampsComplementsDefinitionGateway } from '../api/sys-champs-complements-definition.gateway';

/** Adaptateur HTTP du port : ressource /sys_champs_complements_definition de l'API. */
export const sysChampsComplementsDefinitionHttp: SysChampsComplementsDefinitionGateway = {
  list: () => http.get<SysChampsComplementsDefinition[]>("/sys_champs_complements_definition"),
  create: (input) => http.post<SysChampsComplementsDefinition>("/sys_champs_complements_definition", input),
  update: (id, input) => http.put<SysChampsComplementsDefinition>(`/sys_champs_complements_definition/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/sys_champs_complements_definition/${encodeURIComponent(id)}`),
};
