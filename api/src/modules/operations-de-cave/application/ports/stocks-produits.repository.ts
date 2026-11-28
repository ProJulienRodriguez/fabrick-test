import { Repository } from '../../../../core/persistence/repository';
import type { StocksProduits } from '../../domain/stocks-produits';

/** Port de persistance des lignes de STOCKS_PRODUITS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class StocksProduitsRepository extends Repository<StocksProduits> {}
