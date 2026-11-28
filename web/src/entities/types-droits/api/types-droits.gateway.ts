import { token } from '../../../shared/di';
import type { TypesDroits } from '../model/types-droits';

/** Port d'accès aux lignes de TYPES_DROITS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface TypesDroitsGateway {
  list(): Promise<TypesDroits[]>;
  create(input: Record<string, unknown>): Promise<TypesDroits>;
  update(id: string, input: Record<string, unknown>): Promise<TypesDroits>;
  remove(id: string): Promise<void>;
}

export const typesDroitsGateway = token<TypesDroitsGateway>("types-droits");
