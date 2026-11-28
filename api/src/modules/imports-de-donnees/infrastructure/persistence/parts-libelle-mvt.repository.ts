import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { PartsLibelleMvt } from '../../domain/parts-libelle-mvt';
import type { PartsLibelleMvtRepository } from '../../application/ports/parts-libelle-mvt.repository';

/** Adaptateur PostgreSQL : table PARTS_LIBELLE_MVT de database/schema.sql. */
export class PgPartsLibelleMvtRepository extends PgRepository<PartsLibelleMvt> implements PartsLibelleMvtRepository {
  constructor() {
    super({
      table: "PARTS_LIBELLE_MVT",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPARTS_LIBELLE_MVT: colonne("IDPARTS_LIBELLE_MVT"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDPARTS_LIBELLE_MVT", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryPartsLibelleMvtRepository extends InMemoryRepository<PartsLibelleMvt> implements PartsLibelleMvtRepository {
  constructor() {
    super("IDPARTS_LIBELLE_MVT");
  }
}
