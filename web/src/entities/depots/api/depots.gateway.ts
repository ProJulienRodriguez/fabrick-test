import { token } from '../../../shared/di';
import type { Depots } from '../model/depots';

/** Port d'accès aux lignes de DEPOTS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface DepotsGateway {
  list(): Promise<Depots[]>;
  create(input: Record<string, unknown>): Promise<Depots>;
  update(id: string, input: Record<string, unknown>): Promise<Depots>;
  remove(id: string): Promise<void>;
}

export const depotsGateway = token<DepotsGateway>("depots");
