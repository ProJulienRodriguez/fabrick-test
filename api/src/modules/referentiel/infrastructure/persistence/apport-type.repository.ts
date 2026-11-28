import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ApportType } from '../../domain/apport-type';
import type { ApportTypeRepository } from '../../application/ports/apport-type.repository';

/** Adaptateur PostgreSQL : table APPORT_TYPE de database/schema.sql. */
export class PgApportTypeRepository extends PgRepository<ApportType> implements ApportTypeRepository {
  constructor() {
    super({
      table: "APPORT_TYPE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDAPPORT_TYPE: colonne("IDAPPORT_TYPE"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        IDAPPORT_FAMILLE: colonne("IDAPPORT_FAMILLE"),
        REGL: colonne("REGL"),
        SANSCONTRAT: colonne("SANSCONTRAT"),
        TVP: colonne("TVP"),
        TVM: colonne("TVM"),
        TDP: colonne("TDP"),
        TCLIENTX: colonne("TCLIENTX"),
        TAP: colonne("TAP"),
        TAM: colonne("TAM"),
        OBSERVATION: colonne("OBSERVATION"),
        MODEECH: colonne("MODEECH"),
        BPDAPP: colonne("BPDAPP"),
        NBRMOIS: colonne("NBRMOIS"),
        NBRJOURS: colonne("NBRJOURS"),
        DTECH: colonne("DTECH"),
        TAUXR: colonne("TAUXR"),
        TAUXP: colonne("TAUXP"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        CodeFrAgriMer: colonne("CodeFrAgriMer"),
        CodeFrAgriMerTypeVin: colonne("CodeFrAgriMerTypeVin"),
        APPORTPERIODEDEBUT: colonne("APPORTPERIODEDEBUT"),
        APPORTPERIODEFIN: colonne("APPORTPERIODEFIN"),
        APPORTANNEEDEBUT: colonne("APPORTANNEEDEBUT"),
        APPORTANNEEFIN: colonne("APPORTANNEEFIN"),
      },
      key: { property: "IDAPPORT_TYPE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryApportTypeRepository extends InMemoryRepository<ApportType> implements ApportTypeRepository {
  constructor() {
    super("IDAPPORT_TYPE");
  }
}
