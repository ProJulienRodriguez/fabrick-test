import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SysParametresAffichagesDefaut } from '../../domain/sys-parametres-affichages-defaut';
import type { SysParametresAffichagesDefautRepository } from '../../application/ports/sys-parametres-affichages-defaut.repository';

/** Adaptateur PostgreSQL : table SYS_Parametres_Affichages_Defaut de database/schema.sql. */
export class PgSysParametresAffichagesDefautRepository extends PgRepository<SysParametresAffichagesDefaut> implements SysParametresAffichagesDefautRepository {
  constructor() {
    super({
      table: "SYS_Parametres_Affichages_Defaut",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDParametres_Affichages_Defaut: colonne("IDParametres_Affichages_Defaut"),
        IDParametres_Affichages: colonne("IDParametres_Affichages"),
        Utilisateurs: colonne("Utilisateurs"),
      },
      key: { property: "IDParametres_Affichages_Defaut", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySysParametresAffichagesDefautRepository extends InMemoryRepository<SysParametresAffichagesDefaut> implements SysParametresAffichagesDefautRepository {
  constructor() {
    super("IDParametres_Affichages_Defaut");
  }
}
