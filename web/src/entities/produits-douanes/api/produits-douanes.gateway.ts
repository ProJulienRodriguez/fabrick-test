import { token } from '../../../shared/di';
import type { ProduitsDouanes } from '../model/produits-douanes';

/** Port d'accès aux lignes de PRODUITS_DOUANES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ProduitsDouanesGateway {
  list(): Promise<ProduitsDouanes[]>;
  create(input: Record<string, unknown>): Promise<ProduitsDouanes>;
  update(id: string, input: Record<string, unknown>): Promise<ProduitsDouanes>;
  remove(id: string): Promise<void>;
}

export const produitsDouanesGateway = token<ProduitsDouanesGateway>("produits-douanes");
