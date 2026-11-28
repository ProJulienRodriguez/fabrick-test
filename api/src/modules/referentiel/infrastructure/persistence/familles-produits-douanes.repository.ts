import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { FamillesProduitsDouanes } from '../../domain/familles-produits-douanes';
import type { FamillesProduitsDouanesRepository } from '../../application/ports/familles-produits-douanes.repository';

/** Adaptateur PostgreSQL : table FAMILLES_PRODUITS_DOUANES de database/schema.sql. */
export class PgFamillesProduitsDouanesRepository extends PgRepository<FamillesProduitsDouanes> implements FamillesProduitsDouanesRepository {
  constructor() {
    super({
      table: "FAMILLES_PRODUITS_DOUANES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDFAMILLES_PRODUITS_DOUANES: colonne("IDFAMILLES_PRODUITS_DOUANES"),
        CODE_FAMILLE: colonne("CODE_FAMILLE"),
        LIBELLE: colonne("LIBELLE"),
        ORDRE_REGIE: colonne("ORDRE_REGIE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDFAMILLES_PRODUITS_DOUANES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryFamillesProduitsDouanesRepository extends InMemoryRepository<FamillesProduitsDouanes> implements FamillesProduitsDouanesRepository {
  constructor() {
    super("IDFAMILLES_PRODUITS_DOUANES");
  }
}
