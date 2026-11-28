import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { DeclarationRecolte } from '../../domain/declaration-recolte';
import type { DeclarationRecolteRepository } from '../../application/ports/declaration-recolte.repository';

/** Adaptateur PostgreSQL : table DECLARATION_RECOLTE de database/schema.sql. */
export class PgDeclarationRecolteRepository extends PgRepository<DeclarationRecolte> implements DeclarationRecolteRepository {
  constructor() {
    super({
      table: "DECLARATION_RECOLTE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDDECLARATION_RECOLTE: colonne("IDDECLARATION_RECOLTE"),
        CAMPAGNE: colonne("CAMPAGNE"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        VOLUME: colonne("VOLUME"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        SURFACE: colonne("SURFACE"),
        ALCOOL_EN_FRANCHISE: colonne("ALCOOL_EN_FRANCHISE"),
        RENDEMENT_KG_HL: colonne("RENDEMENT_KG_HL"),
        VOLUME_LIES: colonne("VOLUME_LIES"),
        ALCOOL_APPORTE_AILLEURS: colonne("ALCOOL_APPORTE_AILLEURS"),
        DEGRE: colonne("DEGRE"),
      },
      key: { property: "IDDECLARATION_RECOLTE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryDeclarationRecolteRepository extends InMemoryRepository<DeclarationRecolte> implements DeclarationRecolteRepository {
  constructor() {
    super("IDDECLARATION_RECOLTE");
  }
}
