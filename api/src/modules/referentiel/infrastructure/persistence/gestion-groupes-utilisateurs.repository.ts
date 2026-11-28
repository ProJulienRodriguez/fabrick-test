import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { GestionGroupesUtilisateurs } from '../../domain/gestion-groupes-utilisateurs';
import type { GestionGroupesUtilisateursRepository } from '../../application/ports/gestion-groupes-utilisateurs.repository';

/** Adaptateur PostgreSQL : table GESTION_GROUPES_UTILISATEURS de database/schema.sql. */
export class PgGestionGroupesUtilisateursRepository extends PgRepository<GestionGroupesUtilisateurs> implements GestionGroupesUtilisateursRepository {
  constructor() {
    super({
      table: "GESTION_GROUPES_UTILISATEURS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDGESTION_GROUPES_UTILISATEURS: colonne("IDGESTION_GROUPES_UTILISATEURS"),
        CodeGroupe: colonne("CodeGroupe"),
        Module: colonne("Module"),
        Valide: colonne("Valide"),
      },
      key: { property: "IDGESTION_GROUPES_UTILISATEURS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryGestionGroupesUtilisateursRepository extends InMemoryRepository<GestionGroupesUtilisateurs> implements GestionGroupesUtilisateursRepository {
  constructor() {
    super("IDGESTION_GROUPES_UTILISATEURS");
  }
}
