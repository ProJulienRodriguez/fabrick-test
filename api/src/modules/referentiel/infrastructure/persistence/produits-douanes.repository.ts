import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ProduitsDouanes } from '../../domain/produits-douanes';
import type { ProduitsDouanesRepository } from '../../application/ports/produits-douanes.repository';

/** Adaptateur PostgreSQL : table PRODUITS_DOUANES de database/schema.sql. */
export class PgProduitsDouanesRepository extends PgRepository<ProduitsDouanes> implements ProduitsDouanesRepository {
  constructor() {
    super({
      table: "PRODUITS_DOUANES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPRODUITS_DOUANES: colonne("IDPRODUITS_DOUANES"),
        CODE_PRODUIT_DOUANE: colonne("CODE_PRODUIT_DOUANE"),
        LIBELLE: colonne("LIBELLE"),
        ID_CATEGORIE_PRODUIT: colonne("ID_CATEGORIE_PRODUIT"),
        CODE_PRODOUANE: colonne("CODE_PRODOUANE"),
        IDTYPES_DROITS: colonne("IDTYPES_DROITS"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDFAMILLES_PRODUITS_DOUANES: colonne("IDFAMILLES_PRODUITS_DOUANES"),
        DEGRE: colonne("DEGRE"),
      },
      key: { property: "IDPRODUITS_DOUANES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryProduitsDouanesRepository extends InMemoryRepository<ProduitsDouanes> implements ProduitsDouanesRepository {
  constructor() {
    super("IDPRODUITS_DOUANES");
  }
}
