import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Sv8Volume } from '../../domain/sv8-volume';
import type { Sv8VolumeRepository } from '../../application/ports/sv8-volume.repository';

/** Adaptateur PostgreSQL : table SV8_VOLUME de database/schema.sql. */
export class PgSv8VolumeRepository extends PgRepository<Sv8Volume> implements Sv8VolumeRepository {
  constructor() {
    super({
      table: "SV8_VOLUME",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSV8_VOLUME: colonne("IDSV8_VOLUME"),
        CAMPAGNE: colonne("CAMPAGNE"),
        IDSV8_PRODUIT: colonne("IDSV8_PRODUIT"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        IDZONE_VITICOLE: colonne("IDZONE_VITICOLE"),
        HLPRO: colonne("HLPRO"),
        TAUX: colonne("TAUX"),
        ALCLIV: colonne("ALCLIV"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        HLTOTAUX: colonne("HLTOTAUX"),
      },
      key: { property: "IDSV8_VOLUME", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySv8VolumeRepository extends InMemoryRepository<Sv8Volume> implements Sv8VolumeRepository {
  constructor() {
    super("IDSV8_VOLUME");
  }
}
