import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { FacturesEntetes } from '../../domain/factures-entetes';
import type { FacturesEntetesRepository } from '../../application/ports/factures-entetes.repository';

/** Adaptateur PostgreSQL : table FACTURES_ENTETES de database/schema.sql. */
export class PgFacturesEntetesRepository extends PgRepository<FacturesEntetes> implements FacturesEntetesRepository {
  constructor() {
    super({
      table: "FACTURES_ENTETES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDFACTURES_ENTETES: colonne("IDFACTURES_ENTETES"),
        IDPREFACTURES_ENTETES: colonne("IDPREFACTURES_ENTETES"),
        NUM_FACTURE: colonne("NUM_FACTURE"),
        DATE_FACTURE: colonne("DATE_FACTURE"),
        PAYEE: colonne("PAYEE"),
        IDCCCAVET4: colonne("IDCCCAVET4"),
        IDVIREMENTS: colonne("IDVIREMENTS"),
        IDEXPORTS_COMPTABLES_FACTURE: colonne("IDEXPORTS_COMPTABLES_FACTURE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDEXPORTS_COMPTABLES_REGLEMENT: colonne("IDEXPORTS_COMPTABLES_REGLEMENT"),
        NUM_PIECE_CPT_FACTURE: colonne("NUM_PIECE_CPT_FACTURE"),
        NUM_PIECE_CPT_REGLEMENT: colonne("NUM_PIECE_CPT_REGLEMENT"),
      },
      key: { property: "IDFACTURES_ENTETES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryFacturesEntetesRepository extends InMemoryRepository<FacturesEntetes> implements FacturesEntetesRepository {
  constructor() {
    super("IDFACTURES_ENTETES");
  }
}
