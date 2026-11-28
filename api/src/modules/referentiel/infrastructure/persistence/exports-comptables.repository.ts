import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ExportsComptables } from '../../domain/exports-comptables';
import type { ExportsComptablesRepository } from '../../application/ports/exports-comptables.repository';

/** Adaptateur PostgreSQL : table EXPORTS_COMPTABLES de database/schema.sql. */
export class PgExportsComptablesRepository extends PgRepository<ExportsComptables> implements ExportsComptablesRepository {
  constructor() {
    super({
      table: "EXPORTS_COMPTABLES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDEXPORTS_COMPTABLES: colonne("IDEXPORTS_COMPTABLES"),
        DATE_EXPORT: colonne("DATE_EXPORT"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        GENERATION_FACTURATION: colonne("GENERATION_FACTURATION"),
        GENERATION_REGLEMENT: colonne("GENERATION_REGLEMENT"),
        CAMPAGNE: colonne("CAMPAGNE"),
        TYPE: colonne("TYPE"),
        DATE_DU: colonne("DATE_DU"),
        DATE_AU: colonne("DATE_AU"),
        FACTURE_DISTILLERIE: colonne("FACTURE_DISTILLERIE"),
        FACTURE_GROUPEMENT: colonne("FACTURE_GROUPEMENT"),
        LIBELLE_COMPTABLE: colonne("LIBELLE_COMPTABLE"),
        LIBELLE: colonne("LIBELLE"),
      },
      key: { property: "IDEXPORTS_COMPTABLES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryExportsComptablesRepository extends InMemoryRepository<ExportsComptables> implements ExportsComptablesRepository {
  constructor() {
    super("IDEXPORTS_COMPTABLES");
  }
}
