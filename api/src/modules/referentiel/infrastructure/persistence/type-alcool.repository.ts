import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { TypeAlcool } from '../../domain/type-alcool';
import type { TypeAlcoolRepository } from '../../application/ports/type-alcool.repository';

/** Adaptateur PostgreSQL : table TYPE_ALCOOL de database/schema.sql. */
export class PgTypeAlcoolRepository extends PgRepository<TypeAlcool> implements TypeAlcoolRepository {
  constructor() {
    super({
      table: "TYPE_ALCOOL",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDTYPE_ALCOOL: colonne("IDTYPE_ALCOOL"),
        CodeTypeAlcool: colonne("CodeTypeAlcool"),
        TypeOnivin: colonne("TypeOnivin"),
        TAVAlcool: colonne("TAVAlcool"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        Colonne_FrAgrimer: colonne("Colonne_FrAgrimer"),
      },
      key: { property: "IDTYPE_ALCOOL", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryTypeAlcoolRepository extends InMemoryRepository<TypeAlcool> implements TypeAlcoolRepository {
  constructor() {
    super("IDTYPE_ALCOOL");
  }
}
