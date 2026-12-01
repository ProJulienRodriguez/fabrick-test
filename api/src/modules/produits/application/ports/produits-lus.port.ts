import type { ProduitPropose } from '../../domain/rules/produits-proposes';

/**
 * Lectures de PRODUITS et PRODUITS_DOUANES (tables du module referentiel, sans surface public/ dans l'espace) :
 * lecture sur données reprises, permise par DEC-04.
 */
export abstract class ProduitsLusPort {
  /** HLitRecherchePremier(PRODUITS, IDPRODUITS, id) : PRODUITS.TypeMLV du produit ('' si vide) ; absent : produit introuvable. */
  abstract typeMLV(idProduit: number): Promise<string | undefined>;

  /** Liste « Produit » de la sélection (AjouterModifier_Selection l. 978-984), filtrée et triée par libellé. */
  abstract proposes(categorieMatierePremiere: number | undefined): Promise<ProduitPropose[]>;
}
