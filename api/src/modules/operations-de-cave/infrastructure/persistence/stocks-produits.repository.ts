import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { StocksProduits } from '../../domain/stocks-produits';
import type { StocksProduitsRepository } from '../../application/ports/stocks-produits.repository';

/** Adaptateur PostgreSQL : table STOCKS_PRODUITS de database/schema.sql. */
export class PgStocksProduitsRepository extends PgRepository<StocksProduits> implements StocksProduitsRepository {
  constructor() {
    super({
      table: "STOCKS_PRODUITS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSTOCKS_PRODUITS: colonne("IDSTOCKS_PRODUITS"),
        IDPRODUITS: colonne("IDPRODUITS"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        IDSOUS_ENTREPOSITAIRES: colonne("IDSOUS_ENTREPOSITAIRES"),
        QTE: colonne("QTE"),
        QTE_PIQUETTE: colonne("QTE_PIQUETTE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        QTE_ALCOOL: colonne("QTE_ALCOOL"),
      },
      key: { property: "IDSTOCKS_PRODUITS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryStocksProduitsRepository extends InMemoryRepository<StocksProduits> implements StocksProduitsRepository {
  constructor() {
    super("IDSTOCKS_PRODUITS");
  }
}
