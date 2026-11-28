import { token } from '../../../shared/di';
import type { Cuves } from '../model/cuves';

/** Port d'accès aux lignes de CUVES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface CuvesGateway {
  list(): Promise<Cuves[]>;
  create(input: Record<string, unknown>): Promise<Cuves>;
  update(id: string, input: Record<string, unknown>): Promise<Cuves>;
  remove(id: string): Promise<void>;
}

export const cuvesGateway = token<CuvesGateway>("cuves");
