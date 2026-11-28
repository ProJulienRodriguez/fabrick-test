import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { EtatFragrimerApports } from '../../domain/etat-fragrimer-apports';
import type { EtatFragrimerApportsRepository } from '../../application/ports/etat-fragrimer-apports.repository';

/** Adaptateur PostgreSQL : table ETAT_FRAGRIMER_APPORTS de database/schema.sql. */
export class PgEtatFragrimerApportsRepository extends PgRepository<EtatFragrimerApports> implements EtatFragrimerApportsRepository {
  constructor() {
    super({
      table: "ETAT_FRAGRIMER_APPORTS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDETAT_FRAGRIMER_APPORTS: colonne("IDETAT_FRAGRIMER_APPORTS"),
        IDETAT_FRAGRIMER_ENTETE: colonne("IDETAT_FRAGRIMER_ENTETE"),
        IDAPPORTS: colonne("IDAPPORTS"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDETAT_FRAGRIMER_APPORTS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryEtatFragrimerApportsRepository extends InMemoryRepository<EtatFragrimerApports> implements EtatFragrimerApportsRepository {
  constructor() {
    super("IDETAT_FRAGRIMER_APPORTS");
  }
}
