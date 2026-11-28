import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { BasePaiementCollecte } from '../../domain/base-paiement-collecte';
import type { BasePaiementCollecteRepository } from '../../application/ports/base-paiement-collecte.repository';

/** Adaptateur PostgreSQL : table BASE_PAIEMENT_COLLECTE de database/schema.sql. */
export class PgBasePaiementCollecteRepository extends PgRepository<BasePaiementCollecte> implements BasePaiementCollecteRepository {
  constructor() {
    super({
      table: "BASE_PAIEMENT_COLLECTE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDBASE_PAIEMENT_COLLECTE: colonne("IDBASE_PAIEMENT_COLLECTE"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        CAMPAGNE: colonne("CAMPAGNE"),
        ALCOOL: colonne("ALCOOL"),
        TARIF: colonne("TARIF"),
        MONTANT: colonne("MONTANT"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDPREFACTURES_ENTETES: colonne("IDPREFACTURES_ENTETES"),
      },
      key: { property: "IDBASE_PAIEMENT_COLLECTE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryBasePaiementCollecteRepository extends InMemoryRepository<BasePaiementCollecte> implements BasePaiementCollecteRepository {
  constructor() {
    super("IDBASE_PAIEMENT_COLLECTE");
  }
}
