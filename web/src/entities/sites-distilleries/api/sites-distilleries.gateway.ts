import { token } from '../../../shared/di';
import type { SitesDistilleries } from '../model/sites-distilleries';

/** Port d'accès aux lignes de SITES_DISTILLERIES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SitesDistilleriesGateway {
  list(): Promise<SitesDistilleries[]>;
  create(input: Record<string, unknown>): Promise<SitesDistilleries>;
  update(id: string, input: Record<string, unknown>): Promise<SitesDistilleries>;
  remove(id: string): Promise<void>;
}

export const sitesDistilleriesGateway = token<SitesDistilleriesGateway>("sites-distilleries");
