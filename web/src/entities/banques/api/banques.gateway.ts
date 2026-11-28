import { token } from '../../../shared/di';
import type { Banques } from '../model/banques';

/** Port d'accès aux lignes de BANQUES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface BanquesGateway {
  list(): Promise<Banques[]>;
  create(input: Record<string, unknown>): Promise<Banques>;
  update(id: string, input: Record<string, unknown>): Promise<Banques>;
  remove(id: string): Promise<void>;
}

export const banquesGateway = token<BanquesGateway>("banques");
