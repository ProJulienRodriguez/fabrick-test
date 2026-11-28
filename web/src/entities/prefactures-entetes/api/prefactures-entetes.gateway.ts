import { token } from '../../../shared/di';
import type { PrefacturesEntetes } from '../model/prefactures-entetes';

/** Port d'accès aux lignes de PREFACTURES_ENTETES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PrefacturesEntetesGateway {
  list(): Promise<PrefacturesEntetes[]>;
  create(input: Record<string, unknown>): Promise<PrefacturesEntetes>;
  update(id: string, input: Record<string, unknown>): Promise<PrefacturesEntetes>;
  remove(id: string): Promise<void>;
}

export const prefacturesEntetesGateway = token<PrefacturesEntetesGateway>("prefactures-entetes");
