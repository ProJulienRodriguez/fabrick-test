import type { LigneOperationDrm, OperationDrm, OptionsDrm, ProduitDrm } from './generation-drm';

/*
 * Données de test de la génération de la DRM (valeurs fictives) : un produit 100 « Eau-de-vie essai » rattaché au
 * produit douane 500 (famille 50, unité hl, TypeMLV F = autre fluide).
 */

export const PRODUIT_ESSAI: ProduitDrm = {
  IDPRODUITS: 100,
  TypeMLV: 'F',
  IDPRODUITS_DOUANES: 500,
  IDFAMILLES_PRODUITS_DOUANES: 50,
  LIBELLE_PRODUIT_DOUANE: 'Eau-de-vie essai',
  ID_CATEGORIE_PRODUIT: 0,
  LIBELLE_UNITE_1: 'hl',
  CAPACITE_BOUTEILLE: 0,
  DEGRE: 0,
};

export const OPTIONS_ESSAI: OptionsDrm = { typeDrm: 1, typeEtat: 1, masquerMatierePremiere: false, masquerAlcool: false, masquerProduitFini: false };

let prochaineLigne = 1000;

/** Ligne d'opération du produit d'essai : entrée de `entree` ou sortie de `sortie`. */
export function ligneEssai(modifs: Partial<LigneOperationDrm> = {}): LigneOperationDrm {
  prochaineLigne += 1;
  return {
    IDOPERATIONS_LIGNES: prochaineLigne,
    IDPRODUITS: 100,
    LIBELLE_PRODUIT: 'Eau-de-vie essai',
    IDPRODUITS_DOUANES: 500,
    LIBELLE_PRODUIT_DOUANE: 'Eau-de-vie essai',
    IDFAMILLES_PRODUITS_DOUANES: 50,
    ID_CATEGORIE_PRODUIT: 0,
    LIBELLE_UNITE_1: 'hl',
    DROIT_CIRCULATION: 0,
    DROIT_SECU: 0,
    DEGRE: 0,
    CAPACITE_BOUTEILLE: 0,
    PRODUIT_ENTREE: true,
    QTE_ENTREE: 0,
    QTE_PIQUETTE_ENTREE: 0,
    QTE_ALCOOL_ENTREE: 0,
    QTE_SORTIE: 0,
    QTE_PIQUETTE_SORTIE: 0,
    QTE_ALCOOL_SORTIE: 0,
    QTE_CONSTATEE: 0,
    QTE_PIQUETTE_CONSTATEE: 0,
    QTE_ALCOOL_CONSTATEE: 0,
    TypeMLV: 'F',
    DEGRE_PRODUIT_DOUANE: 0,
    ...modifs,
  };
}

/** Opération d'essai du site 100 (sans sous-entrepositaire). */
export function operationEssai(id: number, dateMvt: string, typeOperation: number, lignes: LigneOperationDrm[], modifs: Partial<OperationDrm> = {}): OperationDrm {
  return {
    IDOPERATIONS_ENTETES: id,
    AAAAMM: dateMvt.slice(0, 4) + dateMvt.slice(5, 7),
    DATE_MVT: dateMvt,
    IDTYPE_OPERATION: typeOperation,
    IDSITES_DISTILLERIES: 100,
    IDSOUS_ENTREPOSITAIRES: 0,
    IDTYPE_SORTIE: 0,
    IDTYPE_REGIE: 0,
    IDCOMPTEURS_ALCOOL: 0,
    NUM_COMPTEUR: '',
    INDEX_VOLUME_APRES: 0,
    INDEX_ALCOOL_APRES: 0,
    lignes,
    ...modifs,
  };
}
