import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { OperationsLignesSupprimees } from '../../domain/operations-lignes-supprimees';
import type { OperationsLignesSupprimeesRepository } from '../../application/ports/operations-lignes-supprimees.repository';

/** Adaptateur PostgreSQL : table OPERATIONS_LIGNES_SUPPRIMEES de database/schema.sql. */
export class PgOperationsLignesSupprimeesRepository extends PgRepository<OperationsLignesSupprimees> implements OperationsLignesSupprimeesRepository {
  constructor() {
    super({
      table: "OPERATIONS_LIGNES_SUPPRIMEES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDOPERATIONS_LIGNES: colonne("IDOPERATIONS_LIGNES"),
        IDOPERATIONS_ENTETES: colonne("IDOPERATIONS_ENTETES"),
        IDPRODUITS: colonne("IDPRODUITS"),
        LIBELLE_PRODUIT: colonne("LIBELLE_PRODUIT"),
        IDPRODUITS_DOUANES: colonne("IDPRODUITS_DOUANES"),
        LIBELLE_PRODUIT_DOUANE: colonne("LIBELLE_PRODUIT_DOUANE"),
        ID_CATEGORIE_PRODUIT: colonne("ID_CATEGORIE_PRODUIT"),
        CODE_CATEGORIE_PRODUIT: colonne("CODE_CATEGORIE_PRODUIT"),
        IDTYPES_DROITS: colonne("IDTYPES_DROITS"),
        LIBELLE_TYPE_DROIT: colonne("LIBELLE_TYPE_DROIT"),
        DROIT_CIRCULATION: colonne("DROIT_CIRCULATION"),
        DROIT_SECU: colonne("DROIT_SECU"),
        IDFAMILLES_PRODUITS_DOUANES: colonne("IDFAMILLES_PRODUITS_DOUANES"),
        LIBELLE_FAMILLE_PRODUIT_DOUANE: colonne("LIBELLE_FAMILLE_PRODUIT_DOUANE"),
        IDUNITES_STOCKAGES_1: colonne("IDUNITES_STOCKAGES_1"),
        LIBELLE_UNITE_1: colonne("LIBELLE_UNITE_1"),
        IDUNITES_STOCKAGES_2: colonne("IDUNITES_STOCKAGES_2"),
        LIBELLE_UNITE_2: colonne("LIBELLE_UNITE_2"),
        IDFAMILLES_PRODUITS: colonne("IDFAMILLES_PRODUITS"),
        LIBELLE_FAMILLE: colonne("LIBELLE_FAMILLE"),
        DEGRE: colonne("DEGRE"),
        CAPACITE_BOUTEILLE: colonne("CAPACITE_BOUTEILLE"),
        PRODUIT_ENTREE: colonne("PRODUIT_ENTREE"),
        QTE_ENTREE: colonne("QTE_ENTREE"),
        QTE_PIQUETTE_ENTREE: colonne("QTE_PIQUETTE_ENTREE"),
        QTE_SORTIE: colonne("QTE_SORTIE"),
        QTE_PIQUETTE_SORTIE: colonne("QTE_PIQUETTE_SORTIE"),
        QTE_CONSTATEE: colonne("QTE_CONSTATEE"),
        QTE_PIQUETTE_CONSTATEE: colonne("QTE_PIQUETTE_CONSTATEE"),
        IDCUVES: colonne("IDCUVES"),
        LIBELLE_CUVE: colonne("LIBELLE_CUVE"),
        QTE_ALCOOL_ENTREE: colonne("QTE_ALCOOL_ENTREE"),
        QTE_ALCOOL_SORTIE: colonne("QTE_ALCOOL_SORTIE"),
        QTE_ALCOOL_CONSTATEE: colonne("QTE_ALCOOL_CONSTATEE"),
        VOLUME_ALCOOL: colonne("VOLUME_ALCOOL"),
        VOLUME: colonne("VOLUME"),
      },
      key: { property: "IDOPERATIONS_LIGNES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryOperationsLignesSupprimeesRepository extends InMemoryRepository<OperationsLignesSupprimees> implements OperationsLignesSupprimeesRepository {
  constructor() {
    super("IDOPERATIONS_LIGNES");
  }
}
