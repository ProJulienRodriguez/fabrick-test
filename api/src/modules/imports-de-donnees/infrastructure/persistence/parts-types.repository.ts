import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { PartsTypes } from '../../domain/parts-types';
import type { PartsTypesRepository } from '../../application/ports/parts-types.repository';

/** Adaptateur PostgreSQL : table PARTS_TYPES de database/schema.sql. */
export class PgPartsTypesRepository extends PgRepository<PartsTypes> implements PartsTypesRepository {
  constructor() {
    super({
      table: "PARTS_TYPES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPARTS_TYPE: colonne("IDPARTS_TYPE"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        PU: colonne("PU"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDPARTS_TYPE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryPartsTypesRepository extends InMemoryRepository<PartsTypes> implements PartsTypesRepository {
  constructor() {
    super("IDPARTS_TYPE");
  }
}
