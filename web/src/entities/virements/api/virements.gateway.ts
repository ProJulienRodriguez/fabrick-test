import { token } from '../../../shared/di';
import type { Virements } from '../model/virements';

/** Port d'accès aux lignes de VIREMENTS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface VirementsGateway {
  list(): Promise<Virements[]>;
  create(input: Record<string, unknown>): Promise<Virements>;
  update(id: string, input: Record<string, unknown>): Promise<Virements>;
  remove(id: string): Promise<void>;
}

export const virementsGateway = token<VirementsGateway>("virements");
