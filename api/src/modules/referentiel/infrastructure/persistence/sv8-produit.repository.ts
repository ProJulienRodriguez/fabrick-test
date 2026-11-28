import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Sv8Produit } from '../../domain/sv8-produit';
import type { Sv8ProduitRepository } from '../../application/ports/sv8-produit.repository';

/** Adaptateur PostgreSQL : table SV8_PRODUIT de database/schema.sql. */
export class PgSv8ProduitRepository extends PgRepository<Sv8Produit> implements Sv8ProduitRepository {
  constructor() {
    super({
      table: "SV8_PRODUIT",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSV8_PRODUIT: colonne("IDSV8_PRODUIT"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDSV8_PRODUIT", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySv8ProduitRepository extends InMemoryRepository<Sv8Produit> implements Sv8ProduitRepository {
  constructor() {
    super("IDSV8_PRODUIT");
  }
}
