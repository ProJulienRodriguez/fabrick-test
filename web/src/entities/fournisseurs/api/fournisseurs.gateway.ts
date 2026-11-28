import { token } from '../../../shared/di';
import type { Fournisseurs } from '../model/fournisseurs';

/** Port d'accès aux lignes de FOURNISSEURS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface FournisseursGateway {
  list(): Promise<Fournisseurs[]>;
  create(input: Record<string, unknown>): Promise<Fournisseurs>;
  update(id: string, input: Record<string, unknown>): Promise<Fournisseurs>;
  remove(id: string): Promise<void>;
}

export const fournisseursGateway = token<FournisseursGateway>("fournisseurs");
