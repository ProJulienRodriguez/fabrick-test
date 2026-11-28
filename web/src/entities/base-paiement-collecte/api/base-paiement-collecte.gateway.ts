import { token } from '../../../shared/di';
import type { BasePaiementCollecte } from '../model/base-paiement-collecte';

/** Port d'accès aux lignes de BASE_PAIEMENT_COLLECTE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface BasePaiementCollecteGateway {
  list(): Promise<BasePaiementCollecte[]>;
  create(input: Record<string, unknown>): Promise<BasePaiementCollecte>;
  update(id: string, input: Record<string, unknown>): Promise<BasePaiementCollecte>;
  remove(id: string): Promise<void>;
}

export const basePaiementCollecteGateway = token<BasePaiementCollecteGateway>("base-paiement-collecte");
