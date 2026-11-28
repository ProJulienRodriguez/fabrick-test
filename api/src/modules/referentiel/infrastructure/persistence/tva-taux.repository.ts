import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { TvaTaux } from '../../domain/tva-taux';
import type { TvaTauxRepository } from '../../application/ports/tva-taux.repository';

/** Adaptateur PostgreSQL : table TVA_TAUX de database/schema.sql. */
export class PgTvaTauxRepository extends PgRepository<TvaTaux> implements TvaTauxRepository {
  constructor() {
    super({
      table: "TVA_TAUX",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDTVA_TAUX: colonne("IDTVA_TAUX"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        TAUX: colonne("TAUX"),
        NUM_CPT: colonne("NUM_CPT"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDTVA_TAUX", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryTvaTauxRepository extends InMemoryRepository<TvaTaux> implements TvaTauxRepository {
  constructor() {
    super("IDTVA_TAUX");
  }
}
