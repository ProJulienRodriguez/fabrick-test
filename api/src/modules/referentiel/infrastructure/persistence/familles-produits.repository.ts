import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { FamillesProduits } from '../../domain/familles-produits';
import type { FamillesProduitsRepository } from '../../application/ports/familles-produits.repository';

/** Adaptateur PostgreSQL : table FAMILLES_PRODUITS de database/schema.sql. */
export class PgFamillesProduitsRepository extends PgRepository<FamillesProduits> implements FamillesProduitsRepository {
  constructor() {
    super({
      table: "FAMILLES_PRODUITS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDFAMILLES_PRODUITS: colonne("IDFAMILLES_PRODUITS"),
        CODE_FAMILLE: colonne("CODE_FAMILLE"),
        LIBELLE: colonne("LIBELLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDFAMILLES_PRODUITS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryFamillesProduitsRepository extends InMemoryRepository<FamillesProduits> implements FamillesProduitsRepository {
  constructor() {
    super("IDFAMILLES_PRODUITS");
  }
}
