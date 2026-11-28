import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ZoneViticole } from '../../domain/zone-viticole';
import type { ZoneViticoleRepository } from '../../application/ports/zone-viticole.repository';

/** Adaptateur PostgreSQL : table ZONE_VITICOLE de database/schema.sql. */
export class PgZoneViticoleRepository extends PgRepository<ZoneViticole> implements ZoneViticoleRepository {
  constructor() {
    super({
      table: "ZONE_VITICOLE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDZONE_VITICOLE: colonne("IDZONE_VITICOLE"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDZONEPRODOUANE: colonne("IDZONEPRODOUANE"),
      },
      key: { property: "IDZONE_VITICOLE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryZoneViticoleRepository extends InMemoryRepository<ZoneViticole> implements ZoneViticoleRepository {
  constructor() {
    super("IDZONE_VITICOLE");
  }
}
