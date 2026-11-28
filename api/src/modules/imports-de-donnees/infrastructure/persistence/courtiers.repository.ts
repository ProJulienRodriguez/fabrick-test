import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Courtiers } from '../../domain/courtiers';
import type { CourtiersRepository } from '../../application/ports/courtiers.repository';

/** Adaptateur PostgreSQL : table COURTIERS de database/schema.sql. */
export class PgCourtiersRepository extends PgRepository<Courtiers> implements CourtiersRepository {
  constructor() {
    super({
      table: "COURTIERS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDCOURTIERS: colonne("IDCOURTIERS"),
        CODE: colonne("CODE"),
        RAISON_SOCIALE: colonne("RAISON_SOCIALE"),
        NOM: colonne("NOM"),
        PRENOM: colonne("PRENOM"),
        ADRESSE1: colonne("ADRESSE1"),
        ADRESSE2: colonne("ADRESSE2"),
        CODEPOSTAL: colonne("CODEPOSTAL"),
        VILLE: colonne("VILLE"),
        TELEPHONE1: colonne("TELEPHONE1"),
        TELEPHONE2: colonne("TELEPHONE2"),
        TELEPHONEPORTABLE: colonne("TELEPHONEPORTABLE"),
        TELECOPIE: colonne("TELECOPIE"),
        ADRESSEEMAIL: colonne("ADRESSEEMAIL"),
        ADRESSESITE: colonne("ADRESSESITE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDCOURTIERS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryCourtiersRepository extends InMemoryRepository<Courtiers> implements CourtiersRepository {
  constructor() {
    super("IDCOURTIERS");
  }
}
