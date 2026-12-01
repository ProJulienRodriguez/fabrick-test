import { http } from '../../../shared/api';
import type { EtatExpiration, GpuHistoMdp, SessionOuverte } from '../model/gpu-histomdp';
import type { GpuHistoMdpGateway } from '../api/gpu-histomdp.gateway';

/** Adaptateur HTTP du port : ressource /gpu_histomdp de l'API et opérations du lot Connexion (CONTRAT-LOT.md). */
export const gpuHistoMdpHttp: GpuHistoMdpGateway = {
  list: () => http.get<GpuHistoMdp[]>("/gpu_histomdp"),
  create: (input) => http.post<GpuHistoMdp>("/gpu_histomdp", input),
  update: (id, input) => http.put<GpuHistoMdp>(`/gpu_histomdp/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/gpu_histomdp/${encodeURIComponent(id)}`),
  seConnecter: (demande) => http.post<SessionOuverte>("/gpu_histomdp/se-connecter", demande),
  seDeconnecter: () => http.post<void>("/gpu_histomdp/se-deconnecter", undefined),
  expiration: (login) => http.get<EtatExpiration>(`/gpu_histomdp/expiration?login=${encodeURIComponent(login)}`),
  modifierMotDePasse: (demande) => http.post<EtatExpiration>("/gpu_histomdp/modifier-mot-de-passe", demande),
};
