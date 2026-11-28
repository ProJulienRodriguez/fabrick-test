import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { BonLivraison } from '../../domain/bon-livraison';
import type { BonLivraisonRepository } from '../../application/ports/bon-livraison.repository';

/** Adaptateur PostgreSQL : table BON_LIVRAISON de database/schema.sql. */
export class PgBonLivraisonRepository extends PgRepository<BonLivraison> implements BonLivraisonRepository {
  constructor() {
    super({
      table: "BON_LIVRAISON",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDBON_LIVRAISON: colonne("IDBON_LIVRAISON"),
        CAMPAGNE: colonne("CAMPAGNE"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        IDTRANSPORTEURS: colonne("IDTRANSPORTEURS"),
        IDPRODUITS: colonne("IDPRODUITS"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        QUANTITE: colonne("QUANTITE"),
        CODEPOSTAL: colonne("CODEPOSTAL"),
        VILLE: colonne("VILLE"),
        NUM_ENVELOPPE: colonne("NUM_ENVELOPPE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        DATE_ENVELOPPE: colonne("DATE_ENVELOPPE"),
      },
      key: { property: "IDBON_LIVRAISON", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryBonLivraisonRepository extends InMemoryRepository<BonLivraison> implements BonLivraisonRepository {
  constructor() {
    super("IDBON_LIVRAISON");
  }
}
