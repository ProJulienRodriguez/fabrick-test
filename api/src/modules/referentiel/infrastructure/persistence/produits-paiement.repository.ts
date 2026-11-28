import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ProduitsPaiement } from '../../domain/produits-paiement';
import type { ProduitsPaiementRepository } from '../../application/ports/produits-paiement.repository';

/** Adaptateur PostgreSQL : table PRODUITS_PAIEMENT de database/schema.sql. */
export class PgProduitsPaiementRepository extends PgRepository<ProduitsPaiement> implements ProduitsPaiementRepository {
  constructor() {
    super({
      table: "PRODUITS_PAIEMENT",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPRODUITS_PAIEMENT: colonne("IDPRODUITS_PAIEMENT"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        IDFAMILLES_PRODUITS_PAIEMENT: colonne("IDFAMILLES_PRODUITS_PAIEMENT"),
        IDTVA_TAUX: colonne("IDTVA_TAUX"),
        PU: colonne("PU"),
        PARAM_QUANTITE: colonne("PARAM_QUANTITE"),
        PARAM_DEGRE: colonne("PARAM_DEGRE"),
        PARAM_TYPEALCOOL: colonne("PARAM_TYPEALCOOL"),
        PARAM_ALCOOL: colonne("PARAM_ALCOOL"),
        PARAM_MONTANT: colonne("PARAM_MONTANT"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        COEFF_CONV_ALCP: colonne("COEFF_CONV_ALCP"),
        DEDUCTIONCOLLECTE: colonne("DEDUCTIONCOLLECTE"),
        FACTURE_QTE: colonne("FACTURE_QTE"),
        FACTURE_DEGRE: colonne("FACTURE_DEGRE"),
        FACTURE_ALCP: colonne("FACTURE_ALCP"),
        FACTURE_PUHT: colonne("FACTURE_PUHT"),
      },
      key: { property: "IDPRODUITS_PAIEMENT", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryProduitsPaiementRepository extends InMemoryRepository<ProduitsPaiement> implements ProduitsPaiementRepository {
  constructor() {
    super("IDPRODUITS_PAIEMENT");
  }
}
