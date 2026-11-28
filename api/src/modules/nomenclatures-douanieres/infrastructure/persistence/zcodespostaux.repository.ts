import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Zcodespostaux } from '../../domain/zcodespostaux';
import type { ZcodespostauxRepository } from '../../application/ports/zcodespostaux.repository';

/** Adaptateur PostgreSQL : table ZCODESPOSTAUX de database/schema.sql. */
export class PgZcodespostauxRepository extends PgRepository<Zcodespostaux> implements ZcodespostauxRepository {
  constructor() {
    super({
      table: "ZCODESPOSTAUX",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDZCODESPOSTAUX: colonne("IDZCODESPOSTAUX"),
        CodePostal: colonne("CodePostal"),
        Ville: colonne("Ville"),
        Departement: colonne("Département"),
        Region: colonne("Region"),
        Commune: colonne("Commune"),
        Arrondissement: colonne("Arrondissement"),
        Canton: colonne("Canton"),
        ChefLieu: colonne("ChefLieu"),
        CDC: colonne("CDC"),
        FlagCommune: colonne("FlagCommune"),
      },
      key: { property: "IDZCODESPOSTAUX", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryZcodespostauxRepository extends InMemoryRepository<Zcodespostaux> implements ZcodespostauxRepository {
  constructor() {
    super("IDZCODESPOSTAUX");
  }
}
