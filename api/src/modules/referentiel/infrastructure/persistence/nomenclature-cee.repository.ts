import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { NomenclatureCee } from '../../domain/nomenclature-cee';
import type { NomenclatureCeeRepository } from '../../application/ports/nomenclature-cee.repository';

/** Adaptateur PostgreSQL : table NOMENCLATURE_CEE de database/schema.sql. */
export class PgNomenclatureCeeRepository extends PgRepository<NomenclatureCee> implements NomenclatureCeeRepository {
  constructor() {
    super({
      table: "NOMENCLATURE_CEE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDNOMENCLATURE_CEE: colonne("IDNOMENCLATURE_CEE"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        CODE_STAT_REGION: colonne("CODE_STAT_REGION"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDNOMENCLATURE_CEE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryNomenclatureCeeRepository extends InMemoryRepository<NomenclatureCee> implements NomenclatureCeeRepository {
  constructor() {
    super("IDNOMENCLATURE_CEE");
  }
}
