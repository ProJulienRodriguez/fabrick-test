import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Contrat } from '../../domain/contrat';
import type { ContratRepository } from '../../application/ports/contrat.repository';

/** Adaptateur PostgreSQL : table CONTRAT de database/schema.sql. */
export class PgContratRepository extends PgRepository<Contrat> implements ContratRepository {
  constructor() {
    super({
      table: "CONTRAT",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDCONTRAT: colonne("IDCONTRAT"),
        IDAPPORT_TYPE: colonne("IDAPPORT_TYPE"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        NUMC: colonne("NUMC"),
        DATEC: colonne("DATEC"),
        IDTYPEVIN: colonne("IDTYPEVIN"),
        IDZONE_VITICOLE: colonne("IDZONE_VITICOLE"),
        VOLS: colonne("VOLS"),
        DEGS: colonne("DEGS"),
        APS: colonne("APS"),
        VOLE: colonne("VOLE"),
        AVANCE: colonne("AVANCE"),
        OBSERVATION: colonne("OBSERVATION"),
        APURE: colonne("APURE"),
        APURECONF: colonne("APURECONF"),
        DATEECHP: colonne("DATEECHP"),
        FLFACTURE: colonne("FLFACTURE"),
        FLAVANCE: colonne("FLAVANCE"),
        CAMPAGNE: colonne("CAMPAGNE"),
        TypeMLV: colonne("TypeMLV"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        VOLSI: colonne("VOLSI"),
        DEGSI: colonne("DEGSI"),
        APSI: colonne("APSI"),
        TRANCHE: colonne("TRANCHE"),
      },
      key: { property: "IDCONTRAT", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryContratRepository extends InMemoryRepository<Contrat> implements ContratRepository {
  constructor() {
    super("IDCONTRAT");
  }
}
