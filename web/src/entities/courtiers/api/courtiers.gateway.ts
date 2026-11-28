import { token } from '../../../shared/di';
import type { Courtiers } from '../model/courtiers';

/** Port d'accès aux lignes de COURTIERS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface CourtiersGateway {
  list(): Promise<Courtiers[]>;
  create(input: Record<string, unknown>): Promise<Courtiers>;
  update(id: string, input: Record<string, unknown>): Promise<Courtiers>;
  remove(id: string): Promise<void>;
}

export const courtiersGateway = token<CourtiersGateway>("courtiers");
