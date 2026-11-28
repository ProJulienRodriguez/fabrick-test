import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { LienInternet } from '../../domain/lien-internet';
import type { LienInternetRepository } from '../../application/ports/lien-internet.repository';

/** Adaptateur PostgreSQL : table LIEN_INTERNET de database/schema.sql. */
export class PgLienInternetRepository extends PgRepository<LienInternet> implements LienInternetRepository {
  constructor() {
    super({
      table: "LIEN_INTERNET",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDLIEN_INTERNET: colonne("IDLIEN_INTERNET"),
        IDTypeLien: colonne("IDTypeLien"),
        Libelle_TypeLien: colonne("Libelle_TypeLien"),
        Famille: colonne("Famille"),
        Designation: colonne("Designation"),
        Adresse: colonne("Adresse"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDLIEN_INTERNET", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryLienInternetRepository extends InMemoryRepository<LienInternet> implements LienInternetRepository {
  constructor() {
    super("IDLIEN_INTERNET");
  }
}
