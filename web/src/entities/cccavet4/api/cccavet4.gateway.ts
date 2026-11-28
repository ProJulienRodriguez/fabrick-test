import { token } from '../../../shared/di';
import type { Cccavet4 } from '../model/cccavet4';

/** Port d'accès aux lignes de CCCAVET4 : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface Cccavet4Gateway {
  list(): Promise<Cccavet4[]>;
  create(input: Record<string, unknown>): Promise<Cccavet4>;
  update(id: string, input: Record<string, unknown>): Promise<Cccavet4>;
  remove(id: string): Promise<void>;
}

export const cccavet4Gateway = token<Cccavet4Gateway>("cccavet4");
