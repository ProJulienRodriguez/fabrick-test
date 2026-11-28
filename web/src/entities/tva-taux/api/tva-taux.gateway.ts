import { token } from '../../../shared/di';
import type { TvaTaux } from '../model/tva-taux';

/** Port d'accès aux lignes de TVA_TAUX : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface TvaTauxGateway {
  list(): Promise<TvaTaux[]>;
  create(input: Record<string, unknown>): Promise<TvaTaux>;
  update(id: string, input: Record<string, unknown>): Promise<TvaTaux>;
  remove(id: string): Promise<void>;
}

export const tvaTauxGateway = token<TvaTauxGateway>("tva-taux");
