import { token } from '../../../shared/di';
import type { VitiCommunes } from '../model/viti-communes';

/** Port d'accès aux lignes de VITI_COMMUNES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface VitiCommunesGateway {
  list(): Promise<VitiCommunes[]>;
  create(input: Record<string, unknown>): Promise<VitiCommunes>;
  update(id: string, input: Record<string, unknown>): Promise<VitiCommunes>;
  remove(id: string): Promise<void>;
}

export const vitiCommunesGateway = token<VitiCommunesGateway>("viti-communes");
