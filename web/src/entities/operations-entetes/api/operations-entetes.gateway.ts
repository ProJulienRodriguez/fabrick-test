import { token } from '../../../shared/di';
import type { OperationsEntetes } from '../model/operations-entetes';

/** Port d'accès aux lignes de OPERATIONS_ENTETES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface OperationsEntetesGateway {
  list(): Promise<OperationsEntetes[]>;
  create(input: Record<string, unknown>): Promise<OperationsEntetes>;
  update(id: string, input: Record<string, unknown>): Promise<OperationsEntetes>;
  remove(id: string): Promise<void>;
}

export const operationsEntetesGateway = token<OperationsEntetesGateway>("operations-entetes");
