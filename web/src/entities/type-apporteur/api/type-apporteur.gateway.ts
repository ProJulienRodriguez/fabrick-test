import { token } from '../../../shared/di';
import type { TypeApporteur } from '../model/type-apporteur';

/** Port d'accès aux lignes de TYPE_APPORTEUR : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface TypeApporteurGateway {
  list(): Promise<TypeApporteur[]>;
  create(input: Record<string, unknown>): Promise<TypeApporteur>;
  update(id: string, input: Record<string, unknown>): Promise<TypeApporteur>;
  remove(id: string): Promise<void>;
}

export const typeApporteurGateway = token<TypeApporteurGateway>("type-apporteur");
