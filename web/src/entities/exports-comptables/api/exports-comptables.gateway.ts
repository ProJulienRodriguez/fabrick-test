import { token } from '../../../shared/di';
import type { ExportsComptables } from '../model/exports-comptables';

/** Port d'accès aux lignes de EXPORTS_COMPTABLES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ExportsComptablesGateway {
  list(): Promise<ExportsComptables[]>;
  create(input: Record<string, unknown>): Promise<ExportsComptables>;
  update(id: string, input: Record<string, unknown>): Promise<ExportsComptables>;
  remove(id: string): Promise<void>;
}

export const exportsComptablesGateway = token<ExportsComptablesGateway>("exports-comptables");
