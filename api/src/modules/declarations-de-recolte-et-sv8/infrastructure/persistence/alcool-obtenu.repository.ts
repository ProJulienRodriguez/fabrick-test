import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { AlcoolObtenu } from '../../domain/alcool-obtenu';
import type { AlcoolObtenuRepository } from '../../application/ports/alcool-obtenu.repository';

/** Adaptateur PostgreSQL : table ALCOOL_OBTENU de database/schema.sql. */
export class PgAlcoolObtenuRepository extends PgRepository<AlcoolObtenu> implements AlcoolObtenuRepository {
  constructor() {
    super({
      table: "ALCOOL_OBTENU",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDALCOOL_OBTENU: colonne("IDALCOOL_OBTENU"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        TypeMLV: colonne("TypeMLV"),
        HLAlcoolObtenu: colonne("HLAlcoolObtenu"),
        CAMPAGNE: colonne("CAMPAGNE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        DegreObtenu: colonne("DegreObtenu"),
        DoitEtreAffecte: colonne("DoitEtreAffecte"),
        DegreObtenuNonarrondi: colonne("DegréObtenuNonarrondi"),
      },
      key: { property: "IDALCOOL_OBTENU", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryAlcoolObtenuRepository extends InMemoryRepository<AlcoolObtenu> implements AlcoolObtenuRepository {
  constructor() {
    super("IDALCOOL_OBTENU");
  }
}
