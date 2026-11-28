import { token } from '../../../shared/di';
import type { ApportTransfertRepartition } from '../model/apport-transfert-repartition';

/** Port d'accès aux lignes de APPORT_TRANSFERT_REPARTITION : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApportTransfertRepartitionGateway {
  list(): Promise<ApportTransfertRepartition[]>;
  create(input: Record<string, unknown>): Promise<ApportTransfertRepartition>;
  update(id: string, input: Record<string, unknown>): Promise<ApportTransfertRepartition>;
  remove(id: string): Promise<void>;
}

export const apportTransfertRepartitionGateway = token<ApportTransfertRepartitionGateway>("apport-transfert-repartition");
