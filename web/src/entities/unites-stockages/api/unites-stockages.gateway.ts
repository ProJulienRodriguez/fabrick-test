import { token } from '../../../shared/di';
import type { UnitesStockages } from '../model/unites-stockages';

/** Port d'accès aux lignes de UNITES_STOCKAGES : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface UnitesStockagesGateway {
  list(): Promise<UnitesStockages[]>;
  create(input: Record<string, unknown>): Promise<UnitesStockages>;
  update(id: string, input: Record<string, unknown>): Promise<UnitesStockages>;
  remove(id: string): Promise<void>;
}

export const unitesStockagesGateway = token<UnitesStockagesGateway>("unites-stockages");
