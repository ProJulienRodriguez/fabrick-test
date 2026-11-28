import { http } from '../../../shared/api';
import type { ModeleImportapportEntete } from '../model/modele-importapport-entete';
import type { ModeleImportapportEnteteGateway } from '../api/modele-importapport-entete.gateway';

/** Adaptateur HTTP du port : ressource /modele_importapport_entete de l'API. */
export const modeleImportapportEnteteHttp: ModeleImportapportEnteteGateway = {
  list: () => http.get<ModeleImportapportEntete[]>("/modele_importapport_entete"),
  create: (input) => http.post<ModeleImportapportEntete>("/modele_importapport_entete", input),
  update: (id, input) => http.put<ModeleImportapportEntete>(`/modele_importapport_entete/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/modele_importapport_entete/${encodeURIComponent(id)}`),
};
