import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { HistoBonification } from '../../domain/histo-bonification';
import type { HistoBonificationRepository } from '../../application/ports/histo-bonification.repository';

/** Adaptateur PostgreSQL : table HISTO_BONIFICATION de database/schema.sql. */
export class PgHistoBonificationRepository extends PgRepository<HistoBonification> implements HistoBonificationRepository {
  constructor() {
    super({
      table: "HISTO_BONIFICATION",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDHISTO_BONIFICATION: colonne("IDHISTO_BONIFICATION"),
        DegreAvant: colonne("DegreAvant"),
        DegreApres: colonne("DegreApres"),
        ALCPAvant: colonne("ALCPAvant"),
        ALCPApres: colonne("ALCPApres"),
        IDAPPORTS: colonne("IDAPPORTS"),
        DateHeureBonif: colonne("DateHeureBonif"),
        IDHISTO_BONIFICATION_PRECEDENTE: colonne("IDHISTO_BONIFICATION_PRECEDENTE"),
        IDHISTO_BONIFICATION_SUIVANTE: colonne("IDHISTO_BONIFICATION_SUIVANTE"),
      },
      key: { property: "IDHISTO_BONIFICATION", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryHistoBonificationRepository extends InMemoryRepository<HistoBonification> implements HistoBonificationRepository {
  constructor() {
    super("IDHISTO_BONIFICATION");
  }
}
