import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Contacts } from '../../domain/contacts';
import type { ContactsRepository } from '../../application/ports/contacts.repository';

/** Adaptateur PostgreSQL : table CONTACTS de database/schema.sql. */
export class PgContactsRepository extends PgRepository<Contacts> implements ContactsRepository {
  constructor() {
    super({
      table: "CONTACTS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDCONTACTS: colonne("IDCONTACTS"),
        NOM: colonne("NOM"),
        PRENOM: colonne("PRENOM"),
        TELEPHONE1: colonne("TELEPHONE1"),
        TELEPHONE2: colonne("TELEPHONE2"),
        TELEPHONEPORTABLE: colonne("TELEPHONEPORTABLE"),
        ADRESSEEMAIL: colonne("ADRESSEEMAIL"),
        ENVOI_EMAILING: colonne("ENVOI_EMAILING"),
        IDCONTACT_FONCTION: colonne("IDCONTACT_FONCTION"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        ADRESSE1: colonne("ADRESSE1"),
        ADRESSE2: colonne("ADRESSE2"),
        CODEPOSTAL: colonne("CODEPOSTAL"),
        VILLE: colonne("VILLE"),
        PAYS: colonne("PAYS"),
        NUM_MANDAT: colonne("NUM_MANDAT"),
        OBSERVATIONS: colonne("OBSERVATIONS"),
        INVITATIONAG: colonne("INVITATIONAG"),
      },
      key: { property: "IDCONTACTS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryContactsRepository extends InMemoryRepository<Contacts> implements ContactsRepository {
  constructor() {
    super("IDCONTACTS");
  }
}
