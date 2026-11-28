import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Virements } from '../../domain/virements';
import type { VirementsRepository } from '../../application/ports/virements.repository';

/** Adaptateur PostgreSQL : table VIREMENTS de database/schema.sql. */
export class PgVirementsRepository extends PgRepository<Virements> implements VirementsRepository {
  constructor() {
    super({
      table: "VIREMENTS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDVIREMENTS: colonne("IDVIREMENTS"),
        DATE_VIREMENT: colonne("DATE_VIREMENT"),
        IDBANQUES: colonne("IDBANQUES"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDMODE_REGLEMENT: colonne("IDMODE_REGLEMENT"),
        DATE_DU: colonne("DATE_DU"),
        DATE_AU: colonne("DATE_AU"),
        TYPE: colonne("TYPE"),
        CAMPAGNE: colonne("CAMPAGNE"),
        LIBELLE: colonne("LIBELLE"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
      },
      key: { property: "IDVIREMENTS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryVirementsRepository extends InMemoryRepository<Virements> implements VirementsRepository {
  constructor() {
    super("IDVIREMENTS");
  }
}
