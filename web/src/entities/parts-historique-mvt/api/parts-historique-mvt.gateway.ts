import { token } from '../../../shared/di';
import type { PartsHistoriqueMvt } from '../model/parts-historique-mvt';

/** Port d'accès aux lignes de PARTS_HISTORIQUE_MVT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface PartsHistoriqueMvtGateway {
  list(): Promise<PartsHistoriqueMvt[]>;
  create(input: Record<string, unknown>): Promise<PartsHistoriqueMvt>;
  update(id: string, input: Record<string, unknown>): Promise<PartsHistoriqueMvt>;
  remove(id: string): Promise<void>;
}

export const partsHistoriqueMvtGateway = token<PartsHistoriqueMvtGateway>("parts-historique-mvt");
