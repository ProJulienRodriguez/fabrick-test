/*
 * Fiche « Produit » : passage entre la ligne de PRODUITS et les valeurs saisies, contrôle des champs
 * obligatoires, parcours des fiches et degré du produit douane (docs/origine/fiche_produits.md).
 */
import type { Produits } from '../../../entities/produits';

/** Valeurs saisies de la fiche, par propriété de PRODUITS (texte de la saisie). */
export type ValeursProduit = Record<string, string>;

const PROPRIETES_TEXTE = ['CODE_PRODUIT', 'LIBELLE', 'CODE_APPORT', 'TypeMLV', 'DESCRIPTION_COMMERCIALE', 'MARQUE_COMMERCIALE', 'EXPORT_LIBELLE'] as const;
const PROPRIETES_IDENTIFIANT = [
  'IDPRODUITS_DOUANES',
  'IDUNITES_STOCKAGES_1',
  'IDUNITES_STOCKAGES_2',
  'IDFAMILLES_PRODUITS',
  'IDPRODUITS_PAIEMENT',
  'IDTYPEPRODUITPRODOUANE',
  'IDCATEGORIEPRODUITPRODOUANE',
  'IDNOMENCLATURE_CEE',
  'IDZONE_VITICOLE',
  'IDPRODUITS_STOCK',
] as const;
const PROPRIETES_DECIMALES = ['CAPACITE_BOUTEILLE', 'DEGRE_MIN', 'DEGRE_MAX', 'DEGRE_BOUTEILLE', 'POIDSBRUT', 'POIDSNET'] as const;
const PROPRIETES_BOOLEENNES = ['FISCALISE', 'EXPORT_SORTIE', 'ESTINACTIF'] as const;

/** Champs obligatoires, dans l'ordre du contrôle d'origine (Controle_Fiche_Local, l. 762-766). */
export const CHAMPS_OBLIGATOIRES = ['CODE_PRODUIT', 'LIBELLE', 'IDPRODUITS_DOUANES', 'IDFAMILLES_PRODUITS', 'IDUNITES_STOCKAGES_1'] as const;

/** Message du contrôle des champs obligatoires (décisions L5 et L7 : le code de la classe de fiche est absent). */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Types de produit (tTab_TypeProduitMLVA, registre L1) ; libellés déduits. */
export const TYPES_PRODUIT = [
  { valeur: 'M', libelle: 'Marcs' },
  { valeur: 'S', libelle: 'Autres solides' },
  { valeur: 'L', libelle: 'Lies' },
  { valeur: 'V', libelle: 'Vins' },
  { valeur: 'F', libelle: 'Autres fluides' },
] as const;

/** Catégorie du produit douane pour laquelle le degré est affiché (Gere_Affichage_Champ, l. 811). */
const CATEGORIE_AVEC_DEGRE = 3;

/** Valeurs de la fiche pour une ligne de PRODUITS (fiche vierge sans ligne). */
export function versValeurs(ligne?: Produits): ValeursProduit {
  const source = (ligne ?? {}) as Record<string, unknown>;
  const valeurs: ValeursProduit = {};
  for (const propriete of [...PROPRIETES_TEXTE, ...PROPRIETES_IDENTIFIANT, ...PROPRIETES_DECIMALES, 'CONDITIONNEMENT']) {
    const valeur = source[propriete];
    valeurs[propriete] = valeur === undefined || valeur === null ? '' : String(valeur);
  }
  for (const propriete of PROPRIETES_BOOLEENNES) valeurs[propriete] = String(source[propriete] === true);
  return valeurs;
}

function nombreSaisi(texte: string): number | undefined {
  const propre = texte.trim().replace(',', '.');
  if (propre === '') return undefined;
  const nombre = Number(propre);
  return Number.isFinite(nombre) ? nombre : undefined;
}

/** Corps d'écriture : ni identifiant ni date de mise à jour, les nombres vides ne sont pas envoyés. */
export function versEnregistrement(valeurs: ValeursProduit): Record<string, unknown> {
  const corps: Record<string, unknown> = {};
  for (const propriete of PROPRIETES_TEXTE) corps[propriete] = valeurs[propriete] ?? '';
  for (const propriete of PROPRIETES_BOOLEENNES) corps[propriete] = valeurs[propriete] === 'true';
  for (const propriete of PROPRIETES_IDENTIFIANT) {
    const nombre = nombreSaisi(valeurs[propriete] ?? '');
    if (nombre !== undefined && nombre !== 0) corps[propriete] = nombre;
  }
  for (const propriete of PROPRIETES_DECIMALES) {
    const nombre = nombreSaisi(valeurs[propriete] ?? '');
    if (nombre !== undefined) corps[propriete] = nombre;
  }
  const conditionnement = nombreSaisi(valeurs.CONDITIONNEMENT ?? '');
  if (conditionnement !== undefined) corps.CONDITIONNEMENT = Math.trunc(conditionnement);
  return corps;
}

/** Champs obligatoires non renseignés, dans l'ordre du contrôle : un texte d'espaces est vide, un identifiant à 0 aussi. */
export function champsObligatoiresManquants(valeurs: ValeursProduit): string[] {
  return CHAMPS_OBLIGATOIRES.filter((champ) => {
    const texte = (valeurs[champ] ?? '').trim();
    return champ.startsWith('ID') ? texte === '' || Number(texte) === 0 : texte === '';
  });
}

/** Produits dans l'ordre de parcours de la fiche (déduction : par identifiant). */
export function trierParId(produits: readonly Produits[]): Produits[] {
  return [...produits].sort((a, b) => (a.IDPRODUITS ?? 0) - (b.IDPRODUITS ?? 0));
}

/** Rang visé par Premier, Précédent, Suivant ou Dernier ; sans effet aux bornes. */
export function rangVise(parcours: 'premier' | 'precedent' | 'suivant' | 'dernier', rang: number, total: number): number {
  if (total === 0) return 0;
  const vise = { premier: 0, precedent: rang - 1, suivant: rang + 1, dernier: total - 1 }[parcours];
  return Math.min(Math.max(vise, 0), total - 1);
}

/** Degré du produit douane : visible seulement si sa catégorie vaut 3 (déduction de Gere_Affichage_Champ). */
export function degreProduitDouane(produitDouane?: { ID_CATEGORIE_PRODUIT?: number; DEGRE?: number }): { visible: boolean; valeur: number } {
  if (produitDouane?.ID_CATEGORIE_PRODUIT !== CATEGORIE_AVEC_DEGRE) return { visible: false, valeur: 0 };
  return { visible: true, valeur: produitDouane.DEGRE ?? 0 };
}
