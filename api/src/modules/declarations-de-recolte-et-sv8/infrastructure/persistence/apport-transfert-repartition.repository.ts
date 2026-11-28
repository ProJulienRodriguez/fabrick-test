import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ApportTransfertRepartition } from '../../domain/apport-transfert-repartition';
import type { ApportTransfertRepartitionRepository } from '../../application/ports/apport-transfert-repartition.repository';

/** Adaptateur PostgreSQL : table APPORT_TRANSFERT_REPARTITION de database/schema.sql. */
export class PgApportTransfertRepartitionRepository extends PgRepository<ApportTransfertRepartition> implements ApportTransfertRepartitionRepository {
  constructor() {
    super({
      table: "APPORT_TRANSFERT_REPARTITION",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDAPPORT_TRANSFERT_REPARTITION: colonne("IDAPPORT_TRANSFERT_REPARTITION"),
        POIDSNET: colonne("POIDSNET"),
        VOLUME: colonne("VOLUME"),
        ALCP: colonne("ALCP"),
        IDAPPORT_TRANSFERT: colonne("IDAPPORT_TRANSFERT"),
        IDAPPORTS: colonne("IDAPPORTS"),
        ALCOOLOBTENU: colonne("ALCOOLOBTENU"),
      },
      key: { property: "IDAPPORT_TRANSFERT_REPARTITION", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryApportTransfertRepartitionRepository extends InMemoryRepository<ApportTransfertRepartition> implements ApportTransfertRepartitionRepository {
  constructor() {
    super("IDAPPORT_TRANSFERT_REPARTITION");
  }
}
