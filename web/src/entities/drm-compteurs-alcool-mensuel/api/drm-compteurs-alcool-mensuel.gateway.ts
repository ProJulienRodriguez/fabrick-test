import { token } from '../../../shared/di';
import type { DrmCompteursAlcoolMensuel } from '../model/drm-compteurs-alcool-mensuel';

/** Port d'accès aux lignes de DRM_COMPTEURS_ALCOOL_MENSUEL : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface DrmCompteursAlcoolMensuelGateway {
  list(): Promise<DrmCompteursAlcoolMensuel[]>;
  create(input: Record<string, unknown>): Promise<DrmCompteursAlcoolMensuel>;
  update(id: string, input: Record<string, unknown>): Promise<DrmCompteursAlcoolMensuel>;
  remove(id: string): Promise<void>;
}

export const drmCompteursAlcoolMensuelGateway = token<DrmCompteursAlcoolMensuelGateway>("drm-compteurs-alcool-mensuel");
