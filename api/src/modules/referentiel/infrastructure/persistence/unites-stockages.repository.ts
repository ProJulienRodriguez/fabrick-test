import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { UnitesStockages } from '../../domain/unites-stockages';
import type { UnitesStockagesRepository } from '../../application/ports/unites-stockages.repository';

/** Adaptateur PostgreSQL : table UNITES_STOCKAGES de database/schema.sql. */
export class PgUnitesStockagesRepository extends PgRepository<UnitesStockages> implements UnitesStockagesRepository {
  constructor() {
    super({
      table: "UNITES_STOCKAGES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDUNITES_STOCKAGES: colonne("IDUNITES_STOCKAGES"),
        CODE_UNITE: colonne("CODE_UNITE"),
        LIBELLE: colonne("LIBELLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDUNITES_STOCKAGES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryUnitesStockagesRepository extends InMemoryRepository<UnitesStockages> implements UnitesStockagesRepository {
  constructor() {
    super("IDUNITES_STOCKAGES");
  }
}
