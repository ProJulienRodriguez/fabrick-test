import { token } from '../../../shared/di';
import type { Produits } from '../model/produits';

/** Port d'accès aux lignes de PRODUITS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ProduitsGateway {
  list(): Promise<Produits[]>;
  create(input: Record<string, unknown>): Promise<Produits>;
  update(id: string, input: Record<string, unknown>): Promise<Produits>;
  remove(id: string): Promise<void>;
}

export const produitsGateway = token<ProduitsGateway>("produits");
