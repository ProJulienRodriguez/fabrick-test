import { token } from '../../../shared/di';
import type { VitiServices } from '../model/viti-services';

/** Port d'accès aux lignes de VITI_SERVICES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface VitiServicesGateway {
  list(): Promise<VitiServices[]>;
  create(input: Record<string, unknown>): Promise<VitiServices>;
  update(id: string, input: Record<string, unknown>): Promise<VitiServices>;
  remove(id: string): Promise<void>;
}

export const vitiServicesGateway = token<VitiServicesGateway>("viti-services");
