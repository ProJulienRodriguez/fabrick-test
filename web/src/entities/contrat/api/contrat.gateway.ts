import { token } from '../../../shared/di';
import type { Contrat } from '../model/contrat';

/** Port d'accès aux lignes de CONTRAT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ContratGateway {
  list(): Promise<Contrat[]>;
  create(input: Record<string, unknown>): Promise<Contrat>;
  update(id: string, input: Record<string, unknown>): Promise<Contrat>;
  remove(id: string): Promise<void>;
}

export const contratGateway = token<ContratGateway>("contrat");
