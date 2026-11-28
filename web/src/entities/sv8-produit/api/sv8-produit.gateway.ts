import { token } from '../../../shared/di';
import type { Sv8Produit } from '../model/sv8-produit';

/** Port d'accès aux lignes de SV8_PRODUIT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface Sv8ProduitGateway {
  list(): Promise<Sv8Produit[]>;
  create(input: Record<string, unknown>): Promise<Sv8Produit>;
  update(id: string, input: Record<string, unknown>): Promise<Sv8Produit>;
  remove(id: string): Promise<void>;
}

export const sv8ProduitGateway = token<Sv8ProduitGateway>("sv8-produit");
