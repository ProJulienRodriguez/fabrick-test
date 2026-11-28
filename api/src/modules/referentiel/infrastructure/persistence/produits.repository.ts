import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Produits } from '../../domain/produits';
import type { ProduitsRepository } from '../../application/ports/produits.repository';

/** Adaptateur PostgreSQL : table PRODUITS de database/schema.sql. */
export class PgProduitsRepository extends PgRepository<Produits> implements ProduitsRepository {
  constructor() {
    super({
      table: "PRODUITS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPRODUITS: colonne("IDPRODUITS"),
        CODE_PRODUIT: colonne("CODE_PRODUIT"),
        LIBELLE: colonne("LIBELLE"),
        IDPRODUITS_DOUANES: colonne("IDPRODUITS_DOUANES"),
        IDUNITES_STOCKAGES_1: colonne("IDUNITES_STOCKAGES_1"),
        IDUNITES_STOCKAGES_2: colonne("IDUNITES_STOCKAGES_2"),
        IDFAMILLES_PRODUITS: colonne("IDFAMILLES_PRODUITS"),
        CODE_APPORT: colonne("CODE_APPORT"),
        CAPACITE_BOUTEILLE: colonne("CAPACITE_BOUTEILLE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        DEGRE_MIN: colonne("DEGRE_MIN"),
        DEGRE_MAX: colonne("DEGRE_MAX"),
        DEGRE_BOUTEILLE: colonne("DEGRE_BOUTEILLE"),
        TypeMLV: colonne("TypeMLV"),
        IDPRODUITS_PAIEMENT: colonne("IDPRODUITS_PAIEMENT"),
        CONDITIONNEMENT: colonne("CONDITIONNEMENT"),
        FISCALISE: colonne("FISCALISE"),
        POIDSBRUT: colonne("POIDSBRUT"),
        POIDSNET: colonne("POIDSNET"),
        IDTYPEPRODUITPRODOUANE: colonne("IDTYPEPRODUITPRODOUANE"),
        IDCATEGORIEPRODUITPRODOUANE: colonne("IDCATEGORIEPRODUITPRODOUANE"),
        IDNOMENCLATURE_CEE: colonne("IDNOMENCLATURE_CEE"),
        IDZONE_VITICOLE: colonne("IDZONE_VITICOLE"),
        DESCRIPTION_COMMERCIALE: colonne("DESCRIPTION_COMMERCIALE"),
        MARQUE_COMMERCIALE: colonne("MARQUE_COMMERCIALE"),
        IDPRODUITS_STOCK: colonne("IDPRODUITS_STOCK"),
        EXPORT_SORTIE: colonne("EXPORT_SORTIE"),
        EXPORT_LIBELLE: colonne("EXPORT_LIBELLE"),
        ESTINACTIF: colonne("ESTINACTIF"),
      },
      key: { property: "IDPRODUITS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryProduitsRepository extends InMemoryRepository<Produits> implements ProduitsRepository {
  constructor() {
    super("IDPRODUITS");
  }
}
