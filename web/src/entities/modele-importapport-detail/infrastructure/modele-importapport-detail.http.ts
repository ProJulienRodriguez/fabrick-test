import { http } from '../../../shared/api';
import type { ModeleImportapportDetail } from '../model/modele-importapport-detail';
import type { ModeleImportapportDetailGateway } from '../api/modele-importapport-detail.gateway';

/** Adaptateur HTTP du port : ressource /modele_importapport_detail de l'API, et « Valider » de l'import des apports. */
export const modeleImportapportDetailHttp: ModeleImportapportDetailGateway = {
  list: () => http.get<ModeleImportapportDetail[]>("/modele_importapport_detail"),
  create: (input) => http.post<ModeleImportapportDetail>("/modele_importapport_detail", input),
  update: (id, input) => http.put<ModeleImportapportDetail>(`/modele_importapport_detail/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/modele_importapport_detail/${encodeURIComponent(id)}`),
  validerImportApports: (confirme) => http.post<unknown>("/imports/apports", { confirme }),
};
