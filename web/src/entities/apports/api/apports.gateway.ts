import { token } from '../../../shared/di';
import type { Apports } from '../model/apports';

/** Port d'accès aux lignes de APPORTS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApportsGateway {
  list(): Promise<Apports[]>;
  create(input: Record<string, unknown>): Promise<Apports>;
  update(id: string, input: Record<string, unknown>): Promise<Apports>;
  remove(id: string): Promise<void>;
}

export const apportsGateway = token<ApportsGateway>("apports");
