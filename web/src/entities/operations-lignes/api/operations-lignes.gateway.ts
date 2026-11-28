import { token } from '../../../shared/di';
import type { OperationsLignes } from '../model/operations-lignes';

/** Port d'accès aux lignes de OPERATIONS_LIGNES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface OperationsLignesGateway {
  list(): Promise<OperationsLignes[]>;
  create(input: Record<string, unknown>): Promise<OperationsLignes>;
  update(id: string, input: Record<string, unknown>): Promise<OperationsLignes>;
  remove(id: string): Promise<void>;
}

export const operationsLignesGateway = token<OperationsLignesGateway>("operations-lignes");
