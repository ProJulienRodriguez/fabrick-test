import { token } from '../../../shared/di';
import type { ApportFamille } from '../model/apport-famille';

/** Port d'accès aux lignes de APPORT_FAMILLE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApportFamilleGateway {
  list(): Promise<ApportFamille[]>;
  create(input: Record<string, unknown>): Promise<ApportFamille>;
  update(id: string, input: Record<string, unknown>): Promise<ApportFamille>;
  remove(id: string): Promise<void>;
}

export const apportFamilleGateway = token<ApportFamilleGateway>("apport-famille");
