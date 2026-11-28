import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SysParamsValeurs } from '../../domain/sys-params-valeurs';
import type { SysParamsValeursRepository } from '../../application/ports/sys-params-valeurs.repository';

/** Adaptateur PostgreSQL : table SYS_PARAMS_VALEURS de database/schema.sql. */
export class PgSysParamsValeursRepository extends PgRepository<SysParamsValeurs> implements SysParamsValeursRepository {
  constructor() {
    super({
      table: "SYS_PARAMS_VALEURS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSYS_PARAMS_VALEURS: colonne("IDSYS_PARAMS_VALEURS"),
        IDSYS_PARAMS_DEFINITIONS: colonne("IDSYS_PARAMS_DEFINITIONS"),
        Utilisateurs: colonne("Utilisateurs"),
        Campagne: colonne("Campagne"),
        Valeur: colonne("Valeur"),
        IDSociete: colonne("IDSociete"),
      },
      key: { property: "IDSYS_PARAMS_VALEURS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySysParamsValeursRepository extends InMemoryRepository<SysParamsValeurs> implements SysParamsValeursRepository {
  constructor() {
    super("IDSYS_PARAMS_VALEURS");
  }
}
