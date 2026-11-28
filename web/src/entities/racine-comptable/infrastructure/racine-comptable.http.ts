import { http } from '../../../shared/api';
import type { RacineComptable } from '../model/racine-comptable';
import type { RacineComptableGateway } from '../api/racine-comptable.gateway';

/** Adaptateur HTTP du port : ressource /racine_comptable de l'API. */
export const racineComptableHttp: RacineComptableGateway = {
  list: () => http.get<RacineComptable[]>("/racine_comptable"),
  create: (input) => http.post<RacineComptable>("/racine_comptable", input),
  update: (id, input) => http.put<RacineComptable>(`/racine_comptable/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/racine_comptable/${encodeURIComponent(id)}`),
};
