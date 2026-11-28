import { http } from '../../../shared/api';
import type { StocksProduits } from '../model/stocks-produits';
import type { StocksProduitsGateway } from '../api/stocks-produits.gateway';

/** Adaptateur HTTP du port : ressource /stocks_produits de l'API. */
export const stocksProduitsHttp: StocksProduitsGateway = {
  list: () => http.get<StocksProduits[]>("/stocks_produits"),
  create: (input) => http.post<StocksProduits>("/stocks_produits", input),
  update: (id, input) => http.put<StocksProduits>(`/stocks_produits/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/stocks_produits/${encodeURIComponent(id)}`),
};
