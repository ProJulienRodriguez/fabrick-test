import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Secteur } from '../../domain/secteur';
import type { SecteurRepository } from '../../application/ports/secteur.repository';

/** Adaptateur PostgreSQL : table SECTEUR de database/schema.sql. */
export class PgSecteurRepository extends PgRepository<Secteur> implements SecteurRepository {
  constructor() {
    super({
      table: "SECTEUR",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSECTEUR: colonne("IDSECTEUR"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDSECTEUR", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySecteurRepository extends InMemoryRepository<Secteur> implements SecteurRepository {
  constructor() {
    super("IDSECTEUR");
  }
}
