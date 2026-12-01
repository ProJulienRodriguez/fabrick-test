import { http } from '../../../shared/api';
import type { AlcoolObtenu } from '../model/alcool-obtenu';
import type { LectureApurementSv8, ResultatControleApurementSv8 } from '../model/apurement-sv8';
import type { AlcoolObtenuGateway } from '../api/alcool-obtenu.gateway';

/** Adaptateur HTTP du port : ressource /alcool_obtenu de l'API. */
export const alcoolObtenuHttp: AlcoolObtenuGateway = {
  list: () => http.get<AlcoolObtenu[]>("/alcool_obtenu"),
  create: (input) => http.post<AlcoolObtenu>("/alcool_obtenu", input),
  update: (id, input) => http.put<AlcoolObtenu>(`/alcool_obtenu/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/alcool_obtenu/${encodeURIComponent(id)}`),
  lireApurementSv8: (idSiteTravail) => http.get<LectureApurementSv8>(`/alcool_obtenu/apurement-sv8?idSiteTravail=${encodeURIComponent(String(idSiteTravail))}`),
  controlerApurementSv8:(demande) => http.post<ResultatControleApurementSv8>("/alcool_obtenu/controler-apurement-sv8", demande),
  enregistrerApurementSv8: (demande) => http.post<{ elements: AlcoolObtenu[] }>("/alcool_obtenu/enregistrer-apurement-sv8", demande),
  enregistrerAffectationSv8: (demande) => http.post<unknown>("/alcool_obtenu/enregistrer-affectation-sv8", demande),
};
