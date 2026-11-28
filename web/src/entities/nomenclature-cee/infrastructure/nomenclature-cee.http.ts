import { http } from '../../../shared/api';
import type { NomenclatureCee } from '../model/nomenclature-cee';
import type { NomenclatureCeeGateway } from '../api/nomenclature-cee.gateway';

/** Adaptateur HTTP du port : ressource /nomenclature_cee de l'API. */
export const nomenclatureCeeHttp: NomenclatureCeeGateway = {
  list: () => http.get<NomenclatureCee[]>("/nomenclature_cee"),
  create: (input) => http.post<NomenclatureCee>("/nomenclature_cee", input),
  update: (id, input) => http.put<NomenclatureCee>(`/nomenclature_cee/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/nomenclature_cee/${encodeURIComponent(id)}`),
};
