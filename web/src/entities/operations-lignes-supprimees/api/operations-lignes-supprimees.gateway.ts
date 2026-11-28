import { token } from '../../../shared/di';
import type { OperationsLignesSupprimees } from '../model/operations-lignes-supprimees';

/** Port d'accès aux lignes de OPERATIONS_LIGNES_SUPPRIMEES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface OperationsLignesSupprimeesGateway {
  list(): Promise<OperationsLignesSupprimees[]>;
  create(input: Record<string, unknown>): Promise<OperationsLignesSupprimees>;
  update(id: string, input: Record<string, unknown>): Promise<OperationsLignesSupprimees>;
  remove(id: string): Promise<void>;
}

export const operationsLignesSupprimeesGateway = token<OperationsLignesSupprimeesGateway>("operations-lignes-supprimees");
