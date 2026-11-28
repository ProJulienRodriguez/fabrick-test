import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { EmailingEntete } from '../../domain/emailing-entete';
import type { EmailingEnteteRepository } from '../../application/ports/emailing-entete.repository';

/** Adaptateur PostgreSQL : table EMAILING_ENTETE de database/schema.sql. */
export class PgEmailingEnteteRepository extends PgRepository<EmailingEntete> implements EmailingEnteteRepository {
  constructor() {
    super({
      table: "EMAILING_ENTETE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDEMAILING_ENTETE: colonne("IDEMAILING_ENTETE"),
        DATE: colonne("DATE"),
        HEURE: colonne("HEURE"),
        LIBELLE: colonne("LIBELLE"),
        OBJETDUMAIL: colonne("OBJETDUMAIL"),
        CORPSDUMAIL: colonne("CORPSDUMAIL"),
        LETTRESCOURRIER: colonne("LETTRESCOURRIER"),
        DEMANDEACCUSEDELECTURE: colonne("DEMANDEACCUSEDELECTURE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        PIECEJOINTE_COMPLEMENTAIRE_NOM: colonne("PIECEJOINTE_COMPLEMENTAIRE_NOM"),
        PIECEJOINTE_COMPLEMENTAIRE: colonne("PIECEJOINTE_COMPLEMENTAIRE"),
        STATUTENVOI: colonne("STATUTENVOI"),
      },
      key: { property: "IDEMAILING_ENTETE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryEmailingEnteteRepository extends InMemoryRepository<EmailingEntete> implements EmailingEnteteRepository {
  constructor() {
    super("IDEMAILING_ENTETE");
  }
}
