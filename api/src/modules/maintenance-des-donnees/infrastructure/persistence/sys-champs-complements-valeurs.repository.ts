import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SysChampsComplementsValeurs } from '../../domain/sys-champs-complements-valeurs';
import type { SysChampsComplementsValeursRepository } from '../../application/ports/sys-champs-complements-valeurs.repository';

/** Adaptateur PostgreSQL : table SYS_CHAMPS_COMPLEMENTS_VALEURS de database/schema.sql. */
export class PgSysChampsComplementsValeursRepository extends PgRepository<SysChampsComplementsValeurs> implements SysChampsComplementsValeursRepository {
  constructor() {
    super({
      table: "SYS_CHAMPS_COMPLEMENTS_VALEURS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSYS_CHAMPS_COMPLEMENTS_VALEURS: colonne("IDSYS_CHAMPS_COMPLEMENTS_VALEURS"),
        IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: colonne("IDSYS_CHAMPS_COMPLEMENTS_DEFINITION"),
        Complement_Numero: colonne("Complement_Numero"),
        Table_Lie: colonne("Table_Lie"),
        IdEnrLie: colonne("IdEnrLie"),
        Valeur: colonne("Valeur"),
        Campagne: colonne("Campagne"),
      },
      key: { property: "IDSYS_CHAMPS_COMPLEMENTS_VALEURS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySysChampsComplementsValeursRepository extends InMemoryRepository<SysChampsComplementsValeurs> implements SysChampsComplementsValeursRepository {
  constructor() {
    super("IDSYS_CHAMPS_COMPLEMENTS_VALEURS");
  }
}
