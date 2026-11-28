import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { VitiServices } from '../../domain/viti-services';
import type { VitiServicesRepository } from '../../application/ports/viti-services.repository';

/** Adaptateur PostgreSQL : table VITI_SERVICES de database/schema.sql. */
export class PgVitiServicesRepository extends PgRepository<VitiServices> implements VitiServicesRepository {
  constructor() {
    super({
      table: "VITI_SERVICES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDVITI_SERVICES: colonne("IDVITI_SERVICES"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        ADRESSE1: colonne("ADRESSE1"),
        ADRESSE2: colonne("ADRESSE2"),
        CODEPOSTAL: colonne("CODEPOSTAL"),
        VILLE: colonne("VILLE"),
        TELEPHONE1: colonne("TELEPHONE1"),
        TELEPHONE2: colonne("TELEPHONE2"),
        TELEPHONEPORTABLE: colonne("TELEPHONEPORTABLE"),
        TELECOPIE: colonne("TELECOPIE"),
        ADRESSEEMAIL: colonne("ADRESSEEMAIL"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDVITI_SERVICES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryVitiServicesRepository extends InMemoryRepository<VitiServices> implements VitiServicesRepository {
  constructor() {
    super("IDVITI_SERVICES");
  }
}
