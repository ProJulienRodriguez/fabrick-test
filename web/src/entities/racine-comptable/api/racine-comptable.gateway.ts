import { token } from '../../../shared/di';
import type { RacineComptable } from '../model/racine-comptable';

/** Port d'accès aux lignes de RACINE_COMPTABLE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface RacineComptableGateway {
  list(): Promise<RacineComptable[]>;
  create(input: Record<string, unknown>): Promise<RacineComptable>;
  update(id: string, input: Record<string, unknown>): Promise<RacineComptable>;
  remove(id: string): Promise<void>;
}

export const racineComptableGateway = token<RacineComptableGateway>("racine-comptable");
