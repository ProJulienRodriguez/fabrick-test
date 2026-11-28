import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { CompteursAlcool } from '../../domain/compteurs-alcool';
import type { CompteursAlcoolRepository } from '../../application/ports/compteurs-alcool.repository';

/** Adaptateur PostgreSQL : table COMPTEURS_ALCOOL de database/schema.sql. */
export class PgCompteursAlcoolRepository extends PgRepository<CompteursAlcool> implements CompteursAlcoolRepository {
  constructor() {
    super({
      table: "COMPTEURS_ALCOOL",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDCOMPTEURS_ALCOOL: colonne("IDCOMPTEURS_ALCOOL"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        NUM_COMPTEUR: colonne("NUM_COMPTEUR"),
        INDEX_VOLUME: colonne("INDEX_VOLUME"),
        INDEX_ALCOOL: colonne("INDEX_ALCOOL"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        PRCT_FREINTE: colonne("PRCT_FREINTE"),
      },
      key: { property: "IDCOMPTEURS_ALCOOL", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryCompteursAlcoolRepository extends InMemoryRepository<CompteursAlcool> implements CompteursAlcoolRepository {
  constructor() {
    super("IDCOMPTEURS_ALCOOL");
  }
}
