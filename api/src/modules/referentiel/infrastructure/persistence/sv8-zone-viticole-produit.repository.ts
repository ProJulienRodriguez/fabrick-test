import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Sv8ZoneViticoleProduit } from '../../domain/sv8-zone-viticole-produit';
import type { Sv8ZoneViticoleProduitRepository } from '../../application/ports/sv8-zone-viticole-produit.repository';

/** Adaptateur PostgreSQL : table SV8_ZONE_VITICOLE_PRODUIT de database/schema.sql. */
export class PgSv8ZoneViticoleProduitRepository extends PgRepository<Sv8ZoneViticoleProduit> implements Sv8ZoneViticoleProduitRepository {
  constructor() {
    super({
      table: "SV8_ZONE_VITICOLE_PRODUIT",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSV8_PRODUIT: colonne("IDSV8_PRODUIT"),
        IDZONE_VITICOLE: colonne("IDZONE_VITICOLE"),
        TAUX: colonne("TAUX"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      // Pas de clé primaire dans schema.sql : lecture et création seulement.
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySv8ZoneViticoleProduitRepository extends InMemoryRepository<Sv8ZoneViticoleProduit> implements Sv8ZoneViticoleProduitRepository {
  constructor() {
    super("id");
  }
}
