import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { EmailingDetail } from '../../domain/emailing-detail';
import type { EmailingDetailRepository } from '../../application/ports/emailing-detail.repository';

/** Adaptateur PostgreSQL : table EMAILING_DETAIL de database/schema.sql. */
export class PgEmailingDetailRepository extends PgRepository<EmailingDetail> implements EmailingDetailRepository {
  constructor() {
    super({
      table: "EMAILING_DETAIL",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDEMAILING_DETAIL: colonne("IDEMAILING_DETAIL"),
        IDEMAILING_ENTETE: colonne("IDEMAILING_ENTETE"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        ADRESSEEMAIL: colonne("ADRESSEEMAIL"),
        PIECEJOINTE: colonne("PIECEJOINTE"),
        ENVOIPARCOURRIER: colonne("ENVOIPARCOURRIER"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        ADRESSEEMAIL2: colonne("ADRESSEEMAIL2"),
        ADRESSEEMAIL3: colonne("ADRESSEEMAIL3"),
        STATUTENVOI: colonne("STATUTENVOI"),
      },
      key: { property: "IDEMAILING_DETAIL", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryEmailingDetailRepository extends InMemoryRepository<EmailingDetail> implements EmailingDetailRepository {
  constructor() {
    super("IDEMAILING_DETAIL");
  }
}
