import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SysParametresVersion } from '../../domain/sys-parametres-version';
import type { SysParametresVersionRepository } from '../../application/ports/sys-parametres-version.repository';

/** Adaptateur PostgreSQL : table SYS_Parametres_Version de database/schema.sql. */
export class PgSysParametresVersionRepository extends PgRepository<SysParametresVersion> implements SysParametresVersionRepository {
  constructor() {
    super({
      table: "SYS_Parametres_Version",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDParametres_Version: colonne("IDParametres_Version"),
        Numero_Version_Analyse: colonne("Numero_Version_Analyse"),
        AnalyseCuverieWDD: colonne("AnalyseCuverieWDD"),
        Numero_Version_Logiciel: colonne("Numero_Version_Logiciel"),
        Date_Sauvegarde: colonne("Date_Sauvegarde"),
      },
      key: { property: "IDParametres_Version", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySysParametresVersionRepository extends InMemoryRepository<SysParametresVersion> implements SysParametresVersionRepository {
  constructor() {
    super("IDParametres_Version");
  }
}
