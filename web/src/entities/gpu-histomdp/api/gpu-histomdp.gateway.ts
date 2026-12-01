import { token } from '../../../shared/di';
import type { DemandeConnexion, DemandeModificationMotDePasse, EtatExpiration, GpuHistoMdp, SessionOuverte } from '../model/gpu-histomdp';

/** Port d'accès aux lignes de GPU_HistoMdp : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface GpuHistoMdpGateway {
  list(): Promise<GpuHistoMdp[]>;
  create(input: Record<string, unknown>): Promise<GpuHistoMdp>;
  update(id: string, input: Record<string, unknown>): Promise<GpuHistoMdp>;
  remove(id: string): Promise<void>;
  /** « Se connecter » : ouvre la session (cookie posé par le serveur). */
  seConnecter(demande: DemandeConnexion): Promise<SessionOuverte>;
  /** Ferme la session ouverte. */
  seDeconnecter(): Promise<void>;
  /** Contrôle d'expiration du mot de passe d'un identifiant ([CON-R15]). */
  expiration(login: string): Promise<EtatExpiration>;
  /** « Enregistrer le mot de passe » : change le mot de passe et tient l'historique. */
  modifierMotDePasse(demande: DemandeModificationMotDePasse): Promise<EtatExpiration>;
}

export const gpuHistoMdpGateway = token<GpuHistoMdpGateway>("gpu-histomdp");
