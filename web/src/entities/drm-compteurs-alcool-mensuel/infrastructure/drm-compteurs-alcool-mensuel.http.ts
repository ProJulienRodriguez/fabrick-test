import { http } from '../../../shared/api';
import type { DrmCompteursAlcoolMensuel, EtatDepotDrm, ReponseControleDrm, ReponseGenererDrm } from '../model/drm-compteurs-alcool-mensuel';
import type { DrmCompteursAlcoolMensuelGateway } from '../api/drm-compteurs-alcool-mensuel.gateway';

/** Adaptateur HTTP du port : ressource /drm_compteurs_alcool_mensuel de l'API et ses cas d'usage (CONTRAT-LOT.md). */
export const drmCompteursAlcoolMensuelHttp: DrmCompteursAlcoolMensuelGateway = {
  list: () => http.get<DrmCompteursAlcoolMensuel[]>("/drm_compteurs_alcool_mensuel"),
  create: (input) => http.post<DrmCompteursAlcoolMensuel>("/drm_compteurs_alcool_mensuel", input),
  update: (id, input) => http.put<DrmCompteursAlcoolMensuel>(`/drm_compteurs_alcool_mensuel/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/drm_compteurs_alcool_mensuel/${encodeURIComponent(id)}`),
  controlerDrm: (corps) => http.post<ReponseControleDrm>("/drm_compteurs_alcool_mensuel/controler-drm", corps),
  genererDrm: (corps) => http.post<ReponseGenererDrm>("/drm_compteurs_alcool_mensuel/generer-drm", corps),
  lireDepotDrm: () => http.get<EtatDepotDrm>("/drm_compteurs_alcool_mensuel/depot-drm"),
};
