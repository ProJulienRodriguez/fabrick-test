import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { EmailEditon } from '../../domain/email-editon';
import type { EmailEditonRepository } from '../../application/ports/email-editon.repository';

/** Adaptateur PostgreSQL : table EMAIL_EDITON de database/schema.sql. */
export class PgEmailEditonRepository extends PgRepository<EmailEditon> implements EmailEditonRepository {
  constructor() {
    super({
      table: "EMAIL_EDITON",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDEMAIL_EDITON: colonne("IDEMAIL_EDITON"),
        ReferenceEtat: colonne("ReferenceEtat"),
        Objetemail: colonne("Objetemail"),
        CorpsEmail: colonne("CorpsEmail"),
      },
      key: { property: "IDEMAIL_EDITON", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryEmailEditonRepository extends InMemoryRepository<EmailEditon> implements EmailEditonRepository {
  constructor() {
    super("IDEMAIL_EDITON");
  }
}
