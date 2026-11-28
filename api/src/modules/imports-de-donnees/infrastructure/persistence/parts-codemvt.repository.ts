import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { PartsCodemvt } from '../../domain/parts-codemvt';
import type { PartsCodemvtRepository } from '../../application/ports/parts-codemvt.repository';

/** Adaptateur PostgreSQL : table PARTS_CODEMVT de database/schema.sql. */
export class PgPartsCodemvtRepository extends PgRepository<PartsCodemvt> implements PartsCodemvtRepository {
  constructor() {
    super({
      table: "PARTS_CODEMVT",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPARTS_CODEMVT: colonne("IDPARTS_CODEMVT"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        SENS: colonne("SENS"),
        CONTREPARTIE: colonne("CONTREPARTIE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDPARTS_CODEMVT", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryPartsCodemvtRepository extends InMemoryRepository<PartsCodemvt> implements PartsCodemvtRepository {
  constructor() {
    super("IDPARTS_CODEMVT");
  }
}
