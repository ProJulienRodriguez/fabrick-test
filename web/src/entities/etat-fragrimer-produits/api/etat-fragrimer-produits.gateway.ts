import { token } from '../../../shared/di';
import type { EtatFragrimerProduits } from '../model/etat-fragrimer-produits';

/** Port d'accès aux lignes de ETAT_FRAGRIMER_PRODUITS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EtatFragrimerProduitsGateway {
  list(): Promise<EtatFragrimerProduits[]>;
  create(input: Record<string, unknown>): Promise<EtatFragrimerProduits>;
  update(id: string, input: Record<string, unknown>): Promise<EtatFragrimerProduits>;
  remove(id: string): Promise<void>;
}

export const etatFragrimerProduitsGateway = token<EtatFragrimerProduitsGateway>("etat-fragrimer-produits");
