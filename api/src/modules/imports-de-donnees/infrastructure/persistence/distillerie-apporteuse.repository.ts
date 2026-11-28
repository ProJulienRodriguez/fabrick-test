import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { DistillerieApporteuse } from '../../domain/distillerie-apporteuse';
import type { DistillerieApporteuseRepository } from '../../application/ports/distillerie-apporteuse.repository';

/** Adaptateur PostgreSQL : table DISTILLERIE_APPORTEUSE de database/schema.sql. */
export class PgDistillerieApporteuseRepository extends PgRepository<DistillerieApporteuse> implements DistillerieApporteuseRepository {
  constructor() {
    super({
      table: "DISTILLERIE_APPORTEUSE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDDISTILLERIE_APPORTEUSE: colonne("IDDISTILLERIE_APPORTEUSE"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDDISTILLERIE_APPORTEUSE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryDistillerieApporteuseRepository extends InMemoryRepository<DistillerieApporteuse> implements DistillerieApporteuseRepository {
  constructor() {
    super("IDDISTILLERIE_APPORTEUSE");
  }
}
