import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { PartsHistoriqueMvt } from '../../domain/parts-historique-mvt';
import type { PartsHistoriqueMvtRepository } from '../../application/ports/parts-historique-mvt.repository';

/** Adaptateur PostgreSQL : table PARTS_HISTORIQUE_MVT de database/schema.sql. */
export class PgPartsHistoriqueMvtRepository extends PgRepository<PartsHistoriqueMvt> implements PartsHistoriqueMvtRepository {
  constructor() {
    super({
      table: "PARTS_HISTORIQUE_MVT",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPARTS_HISTORIQUE: colonne("IDPARTS_HISTORIQUE"),
        CAMPAGNE: colonne("CAMPAGNE"),
        NUM_ORDRE: colonne("NUM_ORDRE"),
        NUM_FOLIO: colonne("NUM_FOLIO"),
        DATE_MVT: colonne("DATE_MVT"),
        IDPARTS_CODEMVT: colonne("IDPARTS_CODEMVT"),
        IDPARTS_TYPE: colonne("IDPARTS_TYPE"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        DEBIT: colonne("DEBIT"),
        CREDIT: colonne("CREDIT"),
        LIBELLE: colonne("LIBELLE"),
        OBSERVATION: colonne("OBSERVATION"),
        IDAPPORTEURS_CONTREPARTIE: colonne("IDAPPORTEURS_CONTREPARTIE"),
        MOUVEMENT_VALIDE: colonne("MOUVEMENT_VALIDE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDPARTS_HISTORIQUE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryPartsHistoriqueMvtRepository extends InMemoryRepository<PartsHistoriqueMvt> implements PartsHistoriqueMvtRepository {
  constructor() {
    super("IDPARTS_HISTORIQUE");
  }
}
