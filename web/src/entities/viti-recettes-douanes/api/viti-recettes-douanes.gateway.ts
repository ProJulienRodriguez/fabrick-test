import { token } from '../../../shared/di';
import type { VitiRecettesDouanes } from '../model/viti-recettes-douanes';

/** Port d'accès aux lignes de VITI_RECETTES_DOUANES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface VitiRecettesDouanesGateway {
  list(): Promise<VitiRecettesDouanes[]>;
  create(input: Record<string, unknown>): Promise<VitiRecettesDouanes>;
  update(id: string, input: Record<string, unknown>): Promise<VitiRecettesDouanes>;
  remove(id: string): Promise<void>;
}

export const vitiRecettesDouanesGateway = token<VitiRecettesDouanesGateway>("viti-recettes-douanes");
