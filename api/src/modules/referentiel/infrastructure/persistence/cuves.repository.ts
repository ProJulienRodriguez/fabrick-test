import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Cuves } from '../../domain/cuves';
import type { CuvesRepository } from '../../application/ports/cuves.repository';

/** Adaptateur PostgreSQL : table CUVES de database/schema.sql. */
export class PgCuvesRepository extends PgRepository<Cuves> implements CuvesRepository {
  constructor() {
    super({
      table: "CUVES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDCUVES: colonne("IDCUVES"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        EST_INACTIF: colonne("EST_INACTIF"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDCUVES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryCuvesRepository extends InMemoryRepository<Cuves> implements CuvesRepository {
  constructor() {
    super("IDCUVES");
  }
}
