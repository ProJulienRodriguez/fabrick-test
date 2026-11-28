import { http } from '../../../shared/api';
import type { PartsLibelleMvt } from '../model/parts-libelle-mvt';
import type { PartsLibelleMvtGateway } from '../api/parts-libelle-mvt.gateway';

/** Adaptateur HTTP du port : ressource /parts_libelle_mvt de l'API. */
export const partsLibelleMvtHttp: PartsLibelleMvtGateway = {
  list: () => http.get<PartsLibelleMvt[]>("/parts_libelle_mvt"),
  create: (input) => http.post<PartsLibelleMvt>("/parts_libelle_mvt", input),
  update: (id, input) => http.put<PartsLibelleMvt>(`/parts_libelle_mvt/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/parts_libelle_mvt/${encodeURIComponent(id)}`),
};
