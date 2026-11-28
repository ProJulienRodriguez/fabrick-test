import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Depots } from '../../domain/depots';
import type { DepotsRepository } from '../../application/ports/depots.repository';

/** Adaptateur PostgreSQL : table DEPOTS de database/schema.sql. */
export class PgDepotsRepository extends PgRepository<Depots> implements DepotsRepository {
  constructor() {
    super({
      table: "DEPOTS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDDEPOTS: colonne("IDDEPOTS"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        NOMPROPRIETAIRE: colonne("NOMPROPRIETAIRE"),
        GEOLOCALISATION: colonne("GEOLOCALISATION"),
        OBSERVATION: colonne("OBSERVATION"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDDEPOTS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryDepotsRepository extends InMemoryRepository<Depots> implements DepotsRepository {
  constructor() {
    super("IDDEPOTS");
  }
}
