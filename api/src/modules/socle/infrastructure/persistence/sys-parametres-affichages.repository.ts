import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SysParametresAffichages } from '../../domain/sys-parametres-affichages';
import type { SysParametresAffichagesRepository } from '../../application/ports/sys-parametres-affichages.repository';

/** Adaptateur PostgreSQL : table SYS_Parametres_Affichages de database/schema.sql. */
export class PgSysParametresAffichagesRepository extends PgRepository<SysParametresAffichages> implements SysParametresAffichagesRepository {
  constructor() {
    super({
      table: "SYS_Parametres_Affichages",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDParametres_Affichages: colonne("IDParametres_Affichages"),
        Code_Parametres_Affichages: colonne("Code_Parametres_Affichages"),
        TableHF_Lie: colonne("TableHF_Lie"),
        Utilisateurs: colonne("Utilisateurs"),
        Colonnes: colonne("Colonnes"),
        Tris: colonne("Tris"),
        Coeff_Hauteur_Ligne: colonne("Coeff_Hauteur_Ligne"),
        Couleurs: colonne("Couleurs"),
        Filtre: colonne("Filtre"),
        Regroupement: colonne("Regroupement"),
      },
      key: { property: "IDParametres_Affichages", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySysParametresAffichagesRepository extends InMemoryRepository<SysParametresAffichages> implements SysParametresAffichagesRepository {
  constructor() {
    super("IDParametres_Affichages");
  }
}
