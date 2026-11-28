import { token } from '../../../shared/di';
import type { Compteurs } from '../model/compteurs';

/** Port d'accès aux lignes de COMPTEURS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface CompteursGateway {
  list(): Promise<Compteurs[]>;
  create(input: Record<string, unknown>): Promise<Compteurs>;
  update(id: string, input: Record<string, unknown>): Promise<Compteurs>;
  remove(id: string): Promise<void>;
}

export const compteursGateway = token<CompteursGateway>("compteurs");
