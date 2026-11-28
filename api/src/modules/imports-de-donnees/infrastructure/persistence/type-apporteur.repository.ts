import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { TypeApporteur } from '../../domain/type-apporteur';
import type { TypeApporteurRepository } from '../../application/ports/type-apporteur.repository';

/** Adaptateur PostgreSQL : table TYPE_APPORTEUR de database/schema.sql. */
export class PgTypeApporteurRepository extends PgRepository<TypeApporteur> implements TypeApporteurRepository {
  constructor() {
    super({
      table: "TYPE_APPORTEUR",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDTYPE_APPORTEUR: colonne("IDTYPE_APPORTEUR"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        TYPE_TRAITEMENT: colonne("TYPE_TRAITEMENT"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDTYPE_APPORTEUR", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryTypeApporteurRepository extends InMemoryRepository<TypeApporteur> implements TypeApporteurRepository {
  constructor() {
    super("IDTYPE_APPORTEUR");
  }
}
