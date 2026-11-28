import { token } from '../../../shared/di';
import type { StocksProduits } from '../model/stocks-produits';

/** Port d'accès aux lignes de STOCKS_PRODUITS : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface StocksProduitsGateway {
  list(): Promise<StocksProduits[]>;
  create(input: Record<string, unknown>): Promise<StocksProduits>;
  update(id: string, input: Record<string, unknown>): Promise<StocksProduits>;
  remove(id: string): Promise<void>;
}

export const stocksProduitsGateway = token<StocksProduitsGateway>("stocks-produits");
