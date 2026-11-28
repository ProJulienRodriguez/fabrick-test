import { http } from '../../../shared/api';
import type { PartsCodemvt } from '../model/parts-codemvt';
import type { PartsCodemvtGateway } from '../api/parts-codemvt.gateway';

/** Adaptateur HTTP du port : ressource /parts_codemvt de l'API. */
export const partsCodemvtHttp: PartsCodemvtGateway = {
  list: () => http.get<PartsCodemvt[]>("/parts_codemvt"),
  create: (input) => http.post<PartsCodemvt>("/parts_codemvt", input),
  update: (id, input) => http.put<PartsCodemvt>(`/parts_codemvt/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/parts_codemvt/${encodeURIComponent(id)}`),
};
