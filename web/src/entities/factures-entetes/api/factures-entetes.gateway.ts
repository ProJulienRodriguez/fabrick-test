import { token } from '../../../shared/di';
import type { FacturesEntetes } from '../model/factures-entetes';

/** Port d'accès aux lignes de FACTURES_ENTETES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface FacturesEntetesGateway {
  list(): Promise<FacturesEntetes[]>;
  create(input: Record<string, unknown>): Promise<FacturesEntetes>;
  update(id: string, input: Record<string, unknown>): Promise<FacturesEntetes>;
  remove(id: string): Promise<void>;
}

export const facturesEntetesGateway = token<FacturesEntetesGateway>("factures-entetes");
