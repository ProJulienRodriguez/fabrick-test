import { token } from '../../../shared/di';
import type { TypeAlcool } from '../model/type-alcool';

/** Port d'accès aux lignes de TYPE_ALCOOL : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface TypeAlcoolGateway {
  list(): Promise<TypeAlcool[]>;
  create(input: Record<string, unknown>): Promise<TypeAlcool>;
  update(id: string, input: Record<string, unknown>): Promise<TypeAlcool>;
  remove(id: string): Promise<void>;
}

export const typeAlcoolGateway = token<TypeAlcoolGateway>("type-alcool");
