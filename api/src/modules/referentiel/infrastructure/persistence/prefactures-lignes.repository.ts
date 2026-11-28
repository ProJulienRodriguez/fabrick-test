import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { PrefacturesLignes } from '../../domain/prefactures-lignes';
import type { PrefacturesLignesRepository } from '../../application/ports/prefactures-lignes.repository';

/** Adaptateur PostgreSQL : table PREFACTURES_LIGNES de database/schema.sql. */
export class PgPrefacturesLignesRepository extends PgRepository<PrefacturesLignes> implements PrefacturesLignesRepository {
  constructor() {
    super({
      table: "PREFACTURES_LIGNES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPREFACTURES_LIGNES: colonne("IDPREFACTURES_LIGNES"),
        IDPREFACTURES_ENTETES: colonne("IDPREFACTURES_ENTETES"),
        NUM_LIGNE: colonne("NUM_LIGNE"),
        IDPRODUITS_PAIEMENT: colonne("IDPRODUITS_PAIEMENT"),
        CODE_PRODUITS_PAIEMENT: colonne("CODE_PRODUITS_PAIEMENT"),
        LIBELLE_PRODUITS_PAIEMENT: colonne("LIBELLE_PRODUITS_PAIEMENT"),
        QTE: colonne("QTE"),
        DEGRE: colonne("DEGRE"),
        ALCP: colonne("ALCP"),
        PU: colonne("PU"),
        PN: colonne("PN"),
        IDTVA_TAUX: colonne("IDTVA_TAUX"),
        CODE_TVA_TAUX: colonne("CODE_TVA_TAUX"),
        TVA_TAUX: colonne("TVA_TAUX"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDFAMILLES_PRODUITS_PAIEMENT: colonne("IDFAMILLES_PRODUITS_PAIEMENT"),
      },
      key: { property: "IDPREFACTURES_LIGNES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryPrefacturesLignesRepository extends InMemoryRepository<PrefacturesLignes> implements PrefacturesLignesRepository {
  constructor() {
    super("IDPREFACTURES_LIGNES");
  }
}
