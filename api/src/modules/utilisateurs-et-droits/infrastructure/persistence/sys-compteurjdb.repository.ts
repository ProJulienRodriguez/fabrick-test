import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SysCompteurJDB } from '../../domain/sys-compteurjdb';
import type { SysCompteurJDBRepository } from '../../application/ports/sys-compteurjdb.repository';

/** Adaptateur PostgreSQL : table SYS_CompteurJDB de database/schema.sql. */
export class PgSysCompteurJDBRepository extends PgRepository<SysCompteurJDB> implements SysCompteurJDBRepository {
  constructor() {
    super({
      table: "SYS_CompteurJDB",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSYS_CompteurJDB: colonne("IDSYS_CompteurJDB"),
        Libelle: colonne("Libelle"),
      },
      key: { property: "IDSYS_CompteurJDB", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySysCompteurJDBRepository extends InMemoryRepository<SysCompteurJDB> implements SysCompteurJDBRepository {
  constructor() {
    super("IDSYS_CompteurJDB");
  }
}
