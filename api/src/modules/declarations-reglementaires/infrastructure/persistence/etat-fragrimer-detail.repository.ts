import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { EtatFragrimerDetail } from '../../domain/etat-fragrimer-detail';
import type { EtatFragrimerDetailRepository } from '../../application/ports/etat-fragrimer-detail.repository';

/** Adaptateur PostgreSQL : table ETAT_FRAGRIMER_DETAIL de database/schema.sql. */
export class PgEtatFragrimerDetailRepository extends PgRepository<EtatFragrimerDetail> implements EtatFragrimerDetailRepository {
  constructor() {
    super({
      table: "ETAT_FRAGRIMER_DETAIL",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDETAT_FRAGRIMER_DETAIL: colonne("IDETAT_FRAGRIMER_DETAIL"),
        IDETAT_FRAGRIMER_ENTETE: colonne("IDETAT_FRAGRIMER_ENTETE"),
        IDAPPORTS: colonne("IDAPPORTS"),
        VSI: colonne("VSI"),
        PDSAffecte: colonne("PDSAffecte"),
        VOLAffecte: colonne("VOLAffecte"),
        ALCPAffecte: colonne("ALCPAffecte"),
        AlcObtenuAffecte: colonne("AlcObtenuAffecte"),
        AlcLivre: colonne("AlcLivre"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDETAT_FRAGRIMER_DETAIL", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryEtatFragrimerDetailRepository extends InMemoryRepository<EtatFragrimerDetail> implements EtatFragrimerDetailRepository {
  constructor() {
    super("IDETAT_FRAGRIMER_DETAIL");
  }
}
