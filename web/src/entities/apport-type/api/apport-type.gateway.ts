import { token } from '../../../shared/di';
import type { ApportType } from '../model/apport-type';

/** Port d'accès aux lignes de APPORT_TYPE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApportTypeGateway {
  list(): Promise<ApportType[]>;
  create(input: Record<string, unknown>): Promise<ApportType>;
  update(id: string, input: Record<string, unknown>): Promise<ApportType>;
  remove(id: string): Promise<void>;
}

export const apportTypeGateway = token<ApportTypeGateway>("apport-type");
