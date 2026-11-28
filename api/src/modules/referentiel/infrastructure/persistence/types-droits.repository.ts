import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { TypesDroits } from '../../domain/types-droits';
import type { TypesDroitsRepository } from '../../application/ports/types-droits.repository';

/** Adaptateur PostgreSQL : table TYPES_DROITS de database/schema.sql. */
export class PgTypesDroitsRepository extends PgRepository<TypesDroits> implements TypesDroitsRepository {
  constructor() {
    super({
      table: "TYPES_DROITS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDTYPES_DROITS: colonne("IDTYPES_DROITS"),
        CODE_TYPE_DROIT: colonne("CODE_TYPE_DROIT"),
        LIBELLE: colonne("LIBELLE"),
        DROIT_CIRCULATION: colonne("DROIT_CIRCULATION"),
        DROIT_SECU: colonne("DROIT_SECU"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDTYPES_DROITS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryTypesDroitsRepository extends InMemoryRepository<TypesDroits> implements TypesDroitsRepository {
  constructor() {
    super("IDTYPES_DROITS");
  }
}
