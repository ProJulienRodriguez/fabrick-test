import { token } from '../../../shared/di';
import type { Typevin } from '../model/typevin';

/** Port d'accès aux lignes de TYPEVIN : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface TypevinGateway {
  list(): Promise<Typevin[]>;
  create(input: Record<string, unknown>): Promise<Typevin>;
  update(id: string, input: Record<string, unknown>): Promise<Typevin>;
  remove(id: string): Promise<void>;
}

export const typevinGateway = token<TypevinGateway>("typevin");
