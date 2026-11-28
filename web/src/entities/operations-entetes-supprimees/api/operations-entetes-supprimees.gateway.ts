import { token } from '../../../shared/di';
import type { OperationsEntetesSupprimees } from '../model/operations-entetes-supprimees';

/** Port d'accès aux lignes de OPERATIONS_ENTETES_SUPPRIMEES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface OperationsEntetesSupprimeesGateway {
  list(): Promise<OperationsEntetesSupprimees[]>;
  create(input: Record<string, unknown>): Promise<OperationsEntetesSupprimees>;
  update(id: string, input: Record<string, unknown>): Promise<OperationsEntetesSupprimees>;
  remove(id: string): Promise<void>;
}

export const operationsEntetesSupprimeesGateway = token<OperationsEntetesSupprimeesGateway>("operations-entetes-supprimees");
