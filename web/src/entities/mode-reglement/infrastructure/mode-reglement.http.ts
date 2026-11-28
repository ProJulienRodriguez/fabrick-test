import { http } from '../../../shared/api';
import type { ModeReglement } from '../model/mode-reglement';
import type { ModeReglementGateway } from '../api/mode-reglement.gateway';

/** Adaptateur HTTP du port : ressource /mode_reglement de l'API. */
export const modeReglementHttp: ModeReglementGateway = {
  list: () => http.get<ModeReglement[]>("/mode_reglement"),
  create: (input) => http.post<ModeReglement>("/mode_reglement", input),
  update: (id, input) => http.put<ModeReglement>(`/mode_reglement/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/mode_reglement/${encodeURIComponent(id)}`),
};
