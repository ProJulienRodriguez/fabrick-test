import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Pays } from '../../domain/pays';
import type { PaysRepository } from '../../application/ports/pays.repository';

/** Adaptateur PostgreSQL : table PAYS de database/schema.sql. */
export class PgPaysRepository extends PgRepository<Pays> implements PaysRepository {
  constructor() {
    super({
      table: "PAYS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPAYS: colonne("IDPAYS"),
        Code: colonne("Code"),
        Libelle: colonne("Libelle"),
        CodeISO: colonne("CodeISO"),
      },
      key: { property: "IDPAYS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryPaysRepository extends InMemoryRepository<Pays> implements PaysRepository {
  constructor() {
    super("IDPAYS");
  }
}
