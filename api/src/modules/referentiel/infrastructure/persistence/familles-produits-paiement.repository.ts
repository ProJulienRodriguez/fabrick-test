import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { FamillesProduitsPaiement } from '../../domain/familles-produits-paiement';
import type { FamillesProduitsPaiementRepository } from '../../application/ports/familles-produits-paiement.repository';

/** Adaptateur PostgreSQL : table FAMILLES_PRODUITS_PAIEMENT de database/schema.sql. */
export class PgFamillesProduitsPaiementRepository extends PgRepository<FamillesProduitsPaiement> implements FamillesProduitsPaiementRepository {
  constructor() {
    super({
      table: "FAMILLES_PRODUITS_PAIEMENT",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDFAMILLES_PRODUITS_PAIEMENT: colonne("IDFAMILLES_PRODUITS_PAIEMENT"),
        CODE_FAMILLE: colonne("CODE_FAMILLE"),
        LIBELLE: colonne("LIBELLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        NUM_CPT_ADH: colonne("NUM_CPT_ADH"),
        NUM_CPT_NADH: colonne("NUM_CPT_NADH"),
        SECTION_ANALYTIQUE_ADH: colonne("SECTION_ANALYTIQUE_ADH"),
        SECTION_ANALYTIQUE_NADH: colonne("SECTION_ANALYTIQUE_NADH"),
      },
      key: { property: "IDFAMILLES_PRODUITS_PAIEMENT", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryFamillesProduitsPaiementRepository extends InMemoryRepository<FamillesProduitsPaiement> implements FamillesProduitsPaiementRepository {
  constructor() {
    super("IDFAMILLES_PRODUITS_PAIEMENT");
  }
}
