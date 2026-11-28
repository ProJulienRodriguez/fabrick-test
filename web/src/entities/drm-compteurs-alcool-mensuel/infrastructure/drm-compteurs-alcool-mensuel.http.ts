import { http } from '../../../shared/api';
import type { DrmCompteursAlcoolMensuel } from '../model/drm-compteurs-alcool-mensuel';
import type { DrmCompteursAlcoolMensuelGateway } from '../api/drm-compteurs-alcool-mensuel.gateway';

/** Adaptateur HTTP du port : ressource /drm_compteurs_alcool_mensuel de l'API. */
export const drmCompteursAlcoolMensuelHttp: DrmCompteursAlcoolMensuelGateway = {
  list: () => http.get<DrmCompteursAlcoolMensuel[]>("/drm_compteurs_alcool_mensuel"),
  create: (input) => http.post<DrmCompteursAlcoolMensuel>("/drm_compteurs_alcool_mensuel", input),
  update: (id, input) => http.put<DrmCompteursAlcoolMensuel>(`/drm_compteurs_alcool_mensuel/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/drm_compteurs_alcool_mensuel/${encodeURIComponent(id)}`),
};
