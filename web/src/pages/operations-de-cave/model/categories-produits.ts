/*
 * Catégories de produit des listes de produits du module « Opérations de cave » (constantes d'origine
 * `nCategorieProduit_*`). La catégorie se lit sur le produit douane du produit
 * (`PRODUITS.IDPRODUITS_DOUANES = PRODUITS_DOUANES.IDPRODUITS_DOUANES`, `PRODUITS_DOUANES.ID_CATEGORIE_PRODUIT`),
 * comme dans `Combos.Charge_Combo_Produits`.
 *
 * Hypothèse (décision du référent, lot L2) : tant qu'une constante est `undefined`, le filtre sur la
 * catégorie ne s'applique pas ; ne pas filtrer ne cache aucun produit. Valeurs à relever par l'expert
 * WinDev à réception des sources (DEC-11) ou par l'équipe données dans l'export pilote.
 */

/** Catégorie « matière première » (`nCategorieProduit_Matiere_Premiere`). À reprendre : valeur absente (DEC-11). */
export const CATEGORIE_PRODUIT_MATIERE_PREMIERE: number | undefined = undefined;

/** Catégorie « alcool » (`nCategorieProduit_Alcool`). À reprendre : valeur absente (DEC-11). */
export const CATEGORIE_PRODUIT_ALCOOL: number | undefined = undefined;

/** Catégorie « produit fini » (`nCategorieProduit_Produit_Fini`). À reprendre : valeur absente (DEC-11). */
export const CATEGORIE_PRODUIT_PRODUIT_FINI: number | undefined = undefined;

/** Ce qu'il faut d'un produit pour le filtrer sur sa catégorie. */
interface ProduitCategorise {
  IDPRODUITS_DOUANES?: number;
}

/** Ce qu'il faut d'un produit douane pour lire sa catégorie. */
interface ProduitDouaneCategorise {
  IDPRODUITS_DOUANES?: number;
  ID_CATEGORIE_PRODUIT?: number;
}

/**
 * Produits qui ont un produit douane (jointure de `Charge_Combo_Produits`) et, si la catégorie est
 * connue, dont le produit douane a cette catégorie (`ID_CATEGORIE_PRODUIT = catégorie`).
 */
export function produitsDeCategorie<P extends ProduitCategorise>(
  produits: readonly P[],
  produitsDouanes: readonly ProduitDouaneCategorise[],
  categorie: number | undefined,
): P[] {
  return produits.filter((produit) => {
    const douane = produitsDouanes.find((d) => d.IDPRODUITS_DOUANES !== undefined && d.IDPRODUITS_DOUANES === produit.IDPRODUITS_DOUANES);
    if (!douane) return false;
    return categorie === undefined || douane.ID_CATEGORIE_PRODUIT === categorie;
  });
}
