import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { TexteCourrier } from '../../domain/texte-courrier';
import type { TexteCourrierRepository } from '../../application/ports/texte-courrier.repository';

/** Adaptateur PostgreSQL : table TEXTE_COURRIER de database/schema.sql. */
export class PgTexteCourrierRepository extends PgRepository<TexteCourrier> implements TexteCourrierRepository {
  constructor() {
    super({
      table: "TEXTE_COURRIER",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDTEXTE_COURRIER: colonne("IDTEXTE_COURRIER"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        TEXTE: colonne("TEXTE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDTEXTE_COURRIER", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryTexteCourrierRepository extends InMemoryRepository<TexteCourrier> implements TexteCourrierRepository {
  constructor() {
    super("IDTEXTE_COURRIER");
  }
}
