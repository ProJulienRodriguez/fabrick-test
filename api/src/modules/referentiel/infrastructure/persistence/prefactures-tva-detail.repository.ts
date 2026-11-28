import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { PrefacturesTvaDetail } from '../../domain/prefactures-tva-detail';
import type { PrefacturesTvaDetailRepository } from '../../application/ports/prefactures-tva-detail.repository';

/** Adaptateur PostgreSQL : table PREFACTURES_TVA_DETAIL de database/schema.sql. */
export class PgPrefacturesTvaDetailRepository extends PgRepository<PrefacturesTvaDetail> implements PrefacturesTvaDetailRepository {
  constructor() {
    super({
      table: "PREFACTURES_TVA_DETAIL",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPREFACTURES_TVA_DETAIL: colonne("IDPREFACTURES_TVA_DETAIL"),
        IDPREFACTURES_ENTETES: colonne("IDPREFACTURES_ENTETES"),
        MONTANT_HT: colonne("MONTANT_HT"),
        IDTVA_TAUX: colonne("IDTVA_TAUX"),
        CODE_TVA_TAUX: colonne("CODE_TVA_TAUX"),
        TVA_TAUX: colonne("TVA_TAUX"),
        MONTANT_TVA: colonne("MONTANT_TVA"),
        MONTANT_TTC: colonne("MONTANT_TTC"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDPREFACTURES_TVA_DETAIL", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryPrefacturesTvaDetailRepository extends InMemoryRepository<PrefacturesTvaDetail> implements PrefacturesTvaDetailRepository {
  constructor() {
    super("IDPREFACTURES_TVA_DETAIL");
  }
}
