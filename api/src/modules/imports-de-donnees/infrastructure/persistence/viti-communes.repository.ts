import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { VitiCommunes } from '../../domain/viti-communes';
import type { VitiCommunesRepository } from '../../application/ports/viti-communes.repository';

/** Adaptateur PostgreSQL : table VITI_COMMUNES de database/schema.sql. */
export class PgVitiCommunesRepository extends PgRepository<VitiCommunes> implements VitiCommunesRepository {
  constructor() {
    super({
      table: "VITI_COMMUNES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDVITI_COMMUNES: colonne("IDVITI_COMMUNES"),
        CODE: colonne("CODE"),
        NOM: colonne("NOM"),
        ZONE: colonne("ZONE"),
        VITICULTURE: colonne("VITICULTURE"),
        SACI: colonne("SACI"),
        OBSERVATION: colonne("OBSERVATION"),
        IDVITI_RECETTES_DOUANES: colonne("IDVITI_RECETTES_DOUANES"),
        IDVITI_SERVICES: colonne("IDVITI_SERVICES"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDVITI_COMMUNES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryVitiCommunesRepository extends InMemoryRepository<VitiCommunes> implements VitiCommunesRepository {
  constructor() {
    super("IDVITI_COMMUNES");
  }
}
