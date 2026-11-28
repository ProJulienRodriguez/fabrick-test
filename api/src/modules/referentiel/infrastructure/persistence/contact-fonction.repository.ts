import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ContactFonction } from '../../domain/contact-fonction';
import type { ContactFonctionRepository } from '../../application/ports/contact-fonction.repository';

/** Adaptateur PostgreSQL : table CONTACT_FONCTION de database/schema.sql. */
export class PgContactFonctionRepository extends PgRepository<ContactFonction> implements ContactFonctionRepository {
  constructor() {
    super({
      table: "CONTACT_FONCTION",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDCONTACT_FONCTION: colonne("IDCONTACT_FONCTION"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDCONTACT_FONCTION", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryContactFonctionRepository extends InMemoryRepository<ContactFonction> implements ContactFonctionRepository {
  constructor() {
    super("IDCONTACT_FONCTION");
  }
}
