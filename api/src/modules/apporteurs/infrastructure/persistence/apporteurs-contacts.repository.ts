import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ApporteursContacts } from '../../domain/apporteurs-contacts';
import type { ApporteursContactsRepository } from '../../application/ports/apporteurs-contacts.repository';

/** Liaisons « lien vide HFSQL (0) → NULL » d'APPORTEURS_CONTACTS dans database/schema.sql. */
const LIAISONS_APPORTEURS_CONTACTS = ["IDCONTACTS", "IDAPPORTEURS"] as const;

/** Adaptateur PostgreSQL : table APPORTEURS_CONTACTS de database/schema.sql. */
export class PgApporteursContactsRepository extends PgRepository<ApporteursContacts> implements ApporteursContactsRepository {
  constructor() {
    super({
      table: "APPORTEURS_CONTACTS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDAPPORTEURS_CONTACTS: colonne("IDAPPORTEURS_CONTACTS"),
        IDCONTACTS: colonne("IDCONTACTS"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDAPPORTEURS_CONTACTS", generated: true },
      liaisons: LIAISONS_APPORTEURS_CONTACTS,
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryApporteursContactsRepository extends InMemoryRepository<ApporteursContacts> implements ApporteursContactsRepository {
  constructor() {
    super("IDAPPORTEURS_CONTACTS", { liaisons: LIAISONS_APPORTEURS_CONTACTS });
  }
}
