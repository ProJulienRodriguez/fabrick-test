import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Typevin } from '../../domain/typevin';
import type { TypevinRepository } from '../../application/ports/typevin.repository';

/** Adaptateur PostgreSQL : table TYPEVIN de database/schema.sql. */
export class PgTypevinRepository extends PgRepository<Typevin> implements TypevinRepository {
  constructor() {
    super({
      table: "TYPEVIN",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDTYPEVIN: colonne("IDTYPEVIN"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDTYPEVIN", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryTypevinRepository extends InMemoryRepository<Typevin> implements TypevinRepository {
  constructor() {
    super("IDTYPEVIN");
  }
}
