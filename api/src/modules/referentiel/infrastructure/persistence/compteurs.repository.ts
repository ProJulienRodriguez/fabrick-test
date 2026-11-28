import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Compteurs } from '../../domain/compteurs';
import type { CompteursRepository } from '../../application/ports/compteurs.repository';

/** Adaptateur PostgreSQL : table COMPTEURS de database/schema.sql. */
export class PgCompteursRepository extends PgRepository<Compteurs> implements CompteursRepository {
  constructor() {
    super({
      table: "COMPTEURS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDCOMPTEURS: colonne("IDCOMPTEURS"),
        COMPTEUR_OPERATION: colonne("COMPTEUR_OPERATION"),
        COMPTEUR_PARTS: colonne("COMPTEUR_PARTS"),
        COMPTEUR_REPARTITIONS_APPORTS: colonne("COMPTEUR_REPARTITIONS_APPORTS"),
        COMPTEUR_PREFACTURES_COLLECTES: colonne("COMPTEUR_PREFACTURES_COLLECTES"),
        COMPTEUR_PREFACTURES_APPORTS: colonne("COMPTEUR_PREFACTURES_APPORTS"),
        COMPTEUR_PREFACTURES_MANUELS: colonne("COMPTEUR_PREFACTURES_MANUELS"),
        COMPTEUR_FACTURES: colonne("COMPTEUR_FACTURES"),
        COMPTEUR_CPT: colonne("COMPTEUR_CPT"),
        COMPTEUR_DAE: colonne("COMPTEUR_DAE"),
        COMPTEUR_DSAE: colonne("COMPTEUR_DSAE"),
        COMPTEUR_PREFACTURES_GROUPEMENTS: colonne("COMPTEUR_PREFACTURES_GROUPEMENTS"),
      },
      key: { property: "IDCOMPTEURS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryCompteursRepository extends InMemoryRepository<Compteurs> implements CompteursRepository {
  constructor() {
    super("IDCOMPTEURS");
  }
}
