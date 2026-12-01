/*
 * Liste « Produit » de la sélection d'une ligne de composition (Fiche type d'apport.AjouterModifier_Selection,
 * code l. 978-984 du document) : produits dont le produit douane est de catégorie « matière première »
 * (PRODUITS_DOUANES.id_categorie_produit = nCategorieProduit_Matiere_Premiere), puis PRODUITS.typemlv <> '' et
 * PRODUITS.ESTINACTIF = 0, triés par libellé.
 */

/**
 * Hypothèse (sources absentes, par analogie avec DEC-11 ; décision du registre L2 « nCategorieProduit_Matiere_Premiere »,
 * DECISIONS-AUTRES-LOTS.md l. 367-377) : valeur de nCategorieProduit_Matiere_Premiere inconnue, filtre de catégorie
 * inactif ; renseigner cette constante seule.
 */
export const CATEGORIE_PRODUIT_MATIERE_PREMIERE: number | undefined = undefined;

/** Produit proposé (affiché « Code - Libellé ( TypeMLV ) » par la combo d'origine). */
export interface ProduitPropose {
  IDPRODUITS: number;
  CODE_PRODUIT: string;
  LIBELLE: string;
  TypeMLV: string;
}

/** Ligne de PRODUITS lue (lecture sur données reprises, DEC-04). */
export interface ProduitLu {
  IDPRODUITS: number;
  CODE_PRODUIT?: string | null;
  LIBELLE?: string | null;
  TypeMLV?: string | null;
  ESTINACTIF?: boolean | null;
  IDPRODUITS_DOUANES?: number | null;
}

/** Ligne de PRODUITS_DOUANES lue. */
export interface ProduitDouaneLu {
  IDPRODUITS_DOUANES: number;
  ID_CATEGORIE_PRODUIT?: number | null;
}

/** Produit douane retenu : catégorie « matière première » si la constante est connue, tout produit douane sinon. */
function douaneRetenue(douane: ProduitDouaneLu, categorie: number | undefined): boolean {
  return categorie === undefined || douane.ID_CATEGORIE_PRODUIT === categorie;
}

/** Produits proposés à la sélection, triés par libellé (ordre français). */
export function produitsProposes(
  produits: readonly ProduitLu[],
  douanes: readonly ProduitDouaneLu[],
  categorie: number | undefined = CATEGORIE_PRODUIT_MATIERE_PREMIERE,
): ProduitPropose[] {
  const retenues = new Set(douanes.filter((d) => douaneRetenue(d, categorie)).map((d) => d.IDPRODUITS_DOUANES));
  // ESTINACTIF = 0 : un booléen HFSQL n'est jamais vide, un NULL repris compte comme faux (déduction).
  const proposes = produits
    .filter((p) => p.IDPRODUITS_DOUANES !== undefined && p.IDPRODUITS_DOUANES !== null && retenues.has(p.IDPRODUITS_DOUANES))
    .filter((p) => typeof p.TypeMLV === 'string' && p.TypeMLV !== '' && !p.ESTINACTIF)
    .map((p) => ({ IDPRODUITS: p.IDPRODUITS, CODE_PRODUIT: p.CODE_PRODUIT ?? '', LIBELLE: p.LIBELLE ?? '', TypeMLV: p.TypeMLV ?? '' }));
  return [...proposes].sort((a, b) => a.LIBELLE.localeCompare(b.LIBELLE, 'fr'));
}
