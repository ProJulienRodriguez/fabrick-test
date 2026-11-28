import { token } from '../../../shared/di';
import type { ProduitsPaiement } from '../model/produits-paiement';

/** Port d'accès aux lignes de PRODUITS_PAIEMENT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ProduitsPaiementGateway {
  list(): Promise<ProduitsPaiement[]>;
  create(input: Record<string, unknown>): Promise<ProduitsPaiement>;
  update(id: string, input: Record<string, unknown>): Promise<ProduitsPaiement>;
  remove(id: string): Promise<void>;
}

export const produitsPaiementGateway = token<ProduitsPaiementGateway>("produits-paiement");
