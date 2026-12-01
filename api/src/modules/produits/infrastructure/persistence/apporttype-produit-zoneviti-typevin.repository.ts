import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ApporttypeProduitZonevitiTypevin } from '../../domain/apporttype-produit-zoneviti-typevin';
import type { ApporttypeProduitZonevitiTypevinRepository } from '../../application/ports/apporttype-produit-zoneviti-typevin.repository';

/**
 * Liaisons vers APPORT_TYPE, TYPEVIN, PRODUITS et ZONE_VITICOLE (clés étrangères de schema.sql) : « aucun » (0) est
 * écrit NULL, par exemple le type de vin retiré d'un produit non vin (AjouterModifier_Selection : nIdType = 0).
 */
const LIAISONS = ["IDAPPORT_TYPE", "IDTYPEVIN", "IDPRODUITS", "IDZONE_VITICOLE"] as const;

/** Adaptateur PostgreSQL : table APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN de database/schema.sql. */
export class PgApporttypeProduitZonevitiTypevinRepository extends PgRepository<ApporttypeProduitZonevitiTypevin> implements ApporttypeProduitZonevitiTypevinRepository {
  constructor() {
    super({
      table: "APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN: colonne("IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN"),
        DEGMAXI: colonne("DEGMAXI"),
        DEGMINI: colonne("DEGMINI"),
        IDAPPORT_TYPE: colonne("IDAPPORT_TYPE"),
        IDTYPEVIN: colonne("IDTYPEVIN"),
        IDPRODUITS: colonne("IDPRODUITS"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDZONE_VITICOLE: colonne("IDZONE_VITICOLE"),
        DEGOBL: colonne("DEGOBL"),
      },
      key: { property: "IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN", generated: true },
      liaisons: LIAISONS,
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryApporttypeProduitZonevitiTypevinRepository extends InMemoryRepository<ApporttypeProduitZonevitiTypevin> implements ApporttypeProduitZonevitiTypevinRepository {
  constructor() {
    super("IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN", { liaisons: LIAISONS });
  }
}
