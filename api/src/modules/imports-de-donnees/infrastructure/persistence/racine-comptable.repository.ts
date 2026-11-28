import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { RacineComptable } from '../../domain/racine-comptable';
import type { RacineComptableRepository } from '../../application/ports/racine-comptable.repository';

/** Adaptateur PostgreSQL : table RACINE_COMPTABLE de database/schema.sql. */
export class PgRacineComptableRepository extends PgRepository<RacineComptable> implements RacineComptableRepository {
  constructor() {
    super({
      table: "RACINE_COMPTABLE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDRACINE_COMPTABLE: colonne("IDRACINE_COMPTABLE"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        RACINE_COMPTABLE: colonne("RACINE_COMPTABLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDRACINE_COMPTABLE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryRacineComptableRepository extends InMemoryRepository<RacineComptable> implements RacineComptableRepository {
  constructor() {
    super("IDRACINE_COMPTABLE");
  }
}
