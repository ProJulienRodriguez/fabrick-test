import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SousEntrepositaires } from '../../domain/sous-entrepositaires';
import type { SousEntrepositairesRepository } from '../../application/ports/sous-entrepositaires.repository';

/** Adaptateur PostgreSQL : table SOUS_ENTREPOSITAIRES de database/schema.sql. */
export class PgSousEntrepositairesRepository extends PgRepository<SousEntrepositaires> implements SousEntrepositairesRepository {
  constructor() {
    super({
      table: "SOUS_ENTREPOSITAIRES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSOUS_ENTREPOSITAIRES: colonne("IDSOUS_ENTREPOSITAIRES"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        CODE_SOUS_ENTREPOSITAIRE: colonne("CODE_SOUS_ENTREPOSITAIRE"),
        LIBELLE: colonne("LIBELLE"),
        NUM_ACCISE: colonne("NUM_ACCISE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        CodeFRAgrimer: colonne("CodeFRAgrimer"),
      },
      key: { property: "IDSOUS_ENTREPOSITAIRES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySousEntrepositairesRepository extends InMemoryRepository<SousEntrepositaires> implements SousEntrepositairesRepository {
  constructor() {
    super("IDSOUS_ENTREPOSITAIRES");
  }
}
