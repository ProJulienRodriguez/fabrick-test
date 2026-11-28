import { token } from '../../../shared/di';
import type { ApportTransfert } from '../model/apport-transfert';

/** Port d'accès aux lignes de APPORT_TRANSFERT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApportTransfertGateway {
  list(): Promise<ApportTransfert[]>;
  create(input: Record<string, unknown>): Promise<ApportTransfert>;
  update(id: string, input: Record<string, unknown>): Promise<ApportTransfert>;
  remove(id: string): Promise<void>;
}

export const apportTransfertGateway = token<ApportTransfertGateway>("apport-transfert");
