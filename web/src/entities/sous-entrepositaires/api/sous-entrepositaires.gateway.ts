import { token } from '../../../shared/di';
import type { SousEntrepositaires } from '../model/sous-entrepositaires';

/** Port d'accès aux lignes de SOUS_ENTREPOSITAIRES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SousEntrepositairesGateway {
  list(): Promise<SousEntrepositaires[]>;
  create(input: Record<string, unknown>): Promise<SousEntrepositaires>;
  update(id: string, input: Record<string, unknown>): Promise<SousEntrepositaires>;
  remove(id: string): Promise<void>;
}

export const sousEntrepositairesGateway = token<SousEntrepositairesGateway>("sous-entrepositaires");
