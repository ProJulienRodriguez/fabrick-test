import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Campagnes } from '../../domain/campagnes';
import type { CampagnesRepository } from '../../application/ports/campagnes.repository';

/** Adaptateur PostgreSQL : table CAMPAGNES de database/schema.sql. */
export class PgCampagnesRepository extends PgRepository<Campagnes> implements CampagnesRepository {
  constructor() {
    super({
      table: "CAMPAGNES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDCAMPAGNES: colonne("IDCAMPAGNES"),
        CAMPAGNE: colonne("CAMPAGNE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDCAMPAGNES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryCampagnesRepository extends InMemoryRepository<Campagnes> implements CampagnesRepository {
  constructor() {
    super("IDCAMPAGNES");
  }
}
