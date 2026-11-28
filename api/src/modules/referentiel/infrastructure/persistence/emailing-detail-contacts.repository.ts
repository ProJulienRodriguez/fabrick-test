import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { EmailingDetailContacts } from '../../domain/emailing-detail-contacts';
import type { EmailingDetailContactsRepository } from '../../application/ports/emailing-detail-contacts.repository';

/** Adaptateur PostgreSQL : table EMAILING_DETAIL_CONTACTS de database/schema.sql. */
export class PgEmailingDetailContactsRepository extends PgRepository<EmailingDetailContacts> implements EmailingDetailContactsRepository {
  constructor() {
    super({
      table: "EMAILING_DETAIL_CONTACTS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDEMAILING_DETAIL_CONTACTS: colonne("IDEMAILING_DETAIL_CONTACTS"),
        IDCONTACTS: colonne("IDCONTACTS"),
        IDEMAILING_DETAIL: colonne("IDEMAILING_DETAIL"),
        ADRESSEEMAIL: colonne("ADRESSEEMAIL"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDEMAILING_DETAIL_CONTACTS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryEmailingDetailContactsRepository extends InMemoryRepository<EmailingDetailContacts> implements EmailingDetailContactsRepository {
  constructor() {
    super("IDEMAILING_DETAIL_CONTACTS");
  }
}
