import { token } from '../../../shared/di';
import type { FamillesProduitsPaiement } from '../model/familles-produits-paiement';

/** Port d'accès aux lignes de FAMILLES_PRODUITS_PAIEMENT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface FamillesProduitsPaiementGateway {
  list(): Promise<FamillesProduitsPaiement[]>;
  create(input: Record<string, unknown>): Promise<FamillesProduitsPaiement>;
  update(id: string, input: Record<string, unknown>): Promise<FamillesProduitsPaiement>;
  remove(id: string): Promise<void>;
}

export const famillesProduitsPaiementGateway = token<FamillesProduitsPaiementGateway>("familles-produits-paiement");
