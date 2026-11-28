import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { EtatFragrimerProduits } from '../../domain/etat-fragrimer-produits';
import type { EtatFragrimerProduitsRepository } from '../../application/ports/etat-fragrimer-produits.repository';

/** Adaptateur PostgreSQL : table ETAT_FRAGRIMER_PRODUITS de database/schema.sql. */
export class PgEtatFragrimerProduitsRepository extends PgRepository<EtatFragrimerProduits> implements EtatFragrimerProduitsRepository {
  constructor() {
    super({
      table: "ETAT_FRAGRIMER_PRODUITS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDETAT_FRAGRIMER_PRODUITS: colonne("IDETAT_FRAGRIMER_PRODUITS"),
        IDETAT_FRAGRIMER_ENTETE: colonne("IDETAT_FRAGRIMER_ENTETE"),
        IDPRODUITS: colonne("IDPRODUITS"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDETAT_FRAGRIMER_PRODUITS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryEtatFragrimerProduitsRepository extends InMemoryRepository<EtatFragrimerProduits> implements EtatFragrimerProduitsRepository {
  constructor() {
    super("IDETAT_FRAGRIMER_PRODUITS");
  }
}
