import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { VitiRecettesDouanes } from '../../domain/viti-recettes-douanes';
import type { VitiRecettesDouanesRepository } from '../../application/ports/viti-recettes-douanes.repository';

/** Adaptateur PostgreSQL : table VITI_RECETTES_DOUANES de database/schema.sql. */
export class PgVitiRecettesDouanesRepository extends PgRepository<VitiRecettesDouanes> implements VitiRecettesDouanesRepository {
  constructor() {
    super({
      table: "VITI_RECETTES_DOUANES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDVITI_RECETTES_DOUANES: colonne("IDVITI_RECETTES_DOUANES"),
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
      key: { property: "IDVITI_RECETTES_DOUANES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryVitiRecettesDouanesRepository extends InMemoryRepository<VitiRecettesDouanes> implements VitiRecettesDouanesRepository {
  constructor() {
    super("IDVITI_RECETTES_DOUANES");
  }
}
