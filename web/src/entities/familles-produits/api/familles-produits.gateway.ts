import { token } from '../../../shared/di';
import type { FamillesProduits } from '../model/familles-produits';

/** Port d'accès aux lignes de FAMILLES_PRODUITS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface FamillesProduitsGateway {
  list(): Promise<FamillesProduits[]>;
  create(input: Record<string, unknown>): Promise<FamillesProduits>;
  update(id: string, input: Record<string, unknown>): Promise<FamillesProduits>;
  remove(id: string): Promise<void>;
}

export const famillesProduitsGateway = token<FamillesProduitsGateway>("familles-produits");
