import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SysParametresAffichagesPreFiltres } from '../../domain/sys-parametres-affichages-pre-filtres';
import type { SysParametresAffichagesPreFiltresRepository } from '../../application/ports/sys-parametres-affichages-pre-filtres.repository';

/** Adaptateur PostgreSQL : table SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES de database/schema.sql. */
export class PgSysParametresAffichagesPreFiltresRepository extends PgRepository<SysParametresAffichagesPreFiltres> implements SysParametresAffichagesPreFiltresRepository {
  constructor() {
    super({
      table: "SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES: colonne("IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES"),
        TableHF_Lie: colonne("TableHF_Lie"),
        Filtre: colonne("Filtre"),
      },
      key: { property: "IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySysParametresAffichagesPreFiltresRepository extends InMemoryRepository<SysParametresAffichagesPreFiltres> implements SysParametresAffichagesPreFiltresRepository {
  constructor() {
    super("IDSYS_PARAMETRES_AFFICHAGES_PRE_FILTRES");
  }
}
