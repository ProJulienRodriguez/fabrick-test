import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { EtatFragrimerApporteurs } from '../../domain/etat-fragrimer-apporteurs';
import type { EtatFragrimerApporteursRepository } from '../../application/ports/etat-fragrimer-apporteurs.repository';

/** Adaptateur PostgreSQL : table ETAT_FRAGRIMER_APPORTEURS de database/schema.sql. */
export class PgEtatFragrimerApporteursRepository extends PgRepository<EtatFragrimerApporteurs> implements EtatFragrimerApporteursRepository {
  constructor() {
    super({
      table: "ETAT_FRAGRIMER_APPORTEURS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDETAT_FRAGRIMER_APPORTEURS: colonne("IDETAT_FRAGRIMER_APPORTEURS"),
        IDETAT_FRAGRIMER_ENTETE: colonne("IDETAT_FRAGRIMER_ENTETE"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDETAT_FRAGRIMER_APPORTEURS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryEtatFragrimerApporteursRepository extends InMemoryRepository<EtatFragrimerApporteurs> implements EtatFragrimerApporteursRepository {
  constructor() {
    super("IDETAT_FRAGRIMER_APPORTEURS");
  }
}
