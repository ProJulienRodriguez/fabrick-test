/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { StocksProduits } from './model/stocks-produits';
export { stocksProduitsGateway, type StocksProduitsGateway } from './api/stocks-produits.gateway';
