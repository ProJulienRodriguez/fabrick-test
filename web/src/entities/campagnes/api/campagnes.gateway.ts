import { token } from '../../../shared/di';
import type { Campagnes } from '../model/campagnes';

/** Port d'accès aux lignes de CAMPAGNES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface CampagnesGateway {
  list(): Promise<Campagnes[]>;
  create(input: Record<string, unknown>): Promise<Campagnes>;
  update(id: string, input: Record<string, unknown>): Promise<Campagnes>;
  remove(id: string): Promise<void>;
}

export const campagnesGateway = token<CampagnesGateway>("campagnes");
