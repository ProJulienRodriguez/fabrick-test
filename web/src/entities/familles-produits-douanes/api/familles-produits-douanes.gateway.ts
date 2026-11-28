import { token } from '../../../shared/di';
import type { FamillesProduitsDouanes } from '../model/familles-produits-douanes';

/** Port d'accès aux lignes de FAMILLES_PRODUITS_DOUANES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface FamillesProduitsDouanesGateway {
  list(): Promise<FamillesProduitsDouanes[]>;
  create(input: Record<string, unknown>): Promise<FamillesProduitsDouanes>;
  update(id: string, input: Record<string, unknown>): Promise<FamillesProduitsDouanes>;
  remove(id: string): Promise<void>;
}

export const famillesProduitsDouanesGateway = token<FamillesProduitsDouanesGateway>("familles-produits-douanes");
