import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ModeleImportapportDetail } from '../../domain/modele-importapport-detail';
import type { ModeleImportapportDetailRepository } from '../../application/ports/modele-importapport-detail.repository';

/** Adaptateur PostgreSQL : table MODELE_IMPORTAPPORT_DETAIL de database/schema.sql. */
export class PgModeleImportapportDetailRepository extends PgRepository<ModeleImportapportDetail> implements ModeleImportapportDetailRepository {
  constructor() {
    super({
      table: "MODELE_IMPORTAPPORT_DETAIL",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDMODELE_IMPORTAPPORT_DETAIL: colonne("IDMODELE_IMPORTAPPORT_DETAIL"),
        IDMODELE_IMPORTAPPORT_ENTETE: colonne("IDMODELE_IMPORTAPPORT_ENTETE"),
        NomChamp: colonne("NomChamp"),
        PositionDebut: colonne("PositionDebut"),
        Longueur: colonne("Longueur"),
        ValeurDefaut: colonne("ValeurDefaut"),
        ASaisir: colonne("ASaisir"),
      },
      key: { property: "IDMODELE_IMPORTAPPORT_DETAIL", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryModeleImportapportDetailRepository extends InMemoryRepository<ModeleImportapportDetail> implements ModeleImportapportDetailRepository {
  constructor() {
    super("IDMODELE_IMPORTAPPORT_DETAIL");
  }
}
