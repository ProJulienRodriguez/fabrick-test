import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ModeReglement } from '../../domain/mode-reglement';
import type { ModeReglementRepository } from '../../application/ports/mode-reglement.repository';

/** Adaptateur PostgreSQL : table MODE_REGLEMENT de database/schema.sql. */
export class PgModeReglementRepository extends PgRepository<ModeReglement> implements ModeReglementRepository {
  constructor() {
    super({
      table: "MODE_REGLEMENT",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDMODE_REGLEMENT: colonne("IDMODE_REGLEMENT"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        CODE_GC: colonne("CODE_GC"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDMODE_REGLEMENT", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryModeReglementRepository extends InMemoryRepository<ModeReglement> implements ModeReglementRepository {
  constructor() {
    super("IDMODE_REGLEMENT");
  }
}
