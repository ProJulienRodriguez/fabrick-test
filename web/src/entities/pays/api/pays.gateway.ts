import { token } from '../../../shared/di';
import type { Pays } from '../model/pays';

/** Port d'accès aux lignes de PAYS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PaysGateway {
  list(): Promise<Pays[]>;
  create(input: Record<string, unknown>): Promise<Pays>;
  update(id: string, input: Record<string, unknown>): Promise<Pays>;
  remove(id: string): Promise<void>;
}

export const paysGateway = token<PaysGateway>("pays");
