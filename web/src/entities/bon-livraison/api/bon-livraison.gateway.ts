import { token } from '../../../shared/di';
import type { BonLivraison } from '../model/bon-livraison';

/** Port d'accès aux lignes de BON_LIVRAISON : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface BonLivraisonGateway {
  list(): Promise<BonLivraison[]>;
  create(input: Record<string, unknown>): Promise<BonLivraison>;
  update(id: string, input: Record<string, unknown>): Promise<BonLivraison>;
  remove(id: string): Promise<void>;
}

export const bonLivraisonGateway = token<BonLivraisonGateway>("bon-livraison");
