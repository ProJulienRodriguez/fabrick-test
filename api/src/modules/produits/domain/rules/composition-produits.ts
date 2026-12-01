import { ConfirmationRequise } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';
import type { ApporttypeProduitZonevitiTypevin } from '../apporttype-produit-zoneviti-typevin';

/*
 * Composition des produits d'un type d'apport (onglet « Produits d'apport » de Fiche type d'apport,
 * docs/origine/fiche_apport_type.md). Règles sans identifiant dans les documents : elles sont citées
 * par procédure et numéro de ligne.
 */

type Ligne = Partial<ApporttypeProduitZonevitiTypevin>;

/** Fiche type d'apport.AjouterModifier_Selection l. 64 : question OuiNon d'origine (deux lignes). */
export const QUESTION_PRODUIT_NON_VIN =
  "Le produit sélectionné n'est pas un produit vin, il ne peut être lié à un type de vin\nAjouter le produit sans type de vin?";

/** Fiche type d'apport.AjouterModifier_Selection (l. 1026 du document) : info("Cette ligne existe déjà"). */
export const MESSAGE_LIGNE_EXISTANTE = 'Cette ligne existe déjà';

/** Identifiant d'une liaison : « aucun » (absent, null, '', 0, illisible) vaut 0, comme un lien vide HFSQL. */
export function identifiantLie(valeur: unknown): number {
  if (valeur === undefined || valeur === null || valeur === '') return 0;
  const nombre = Number(valeur);
  return Number.isFinite(nombre) ? nombre : 0;
}

/** Clé d'une ligne dans tabCompositionProduits : TableauCherche sur "m_IDTYPEVIN;m_IDPRODUITS;m_IDZONE_VITICOLE". */
export function cleComposition(ligne: Ligne): string {
  return [ligne.IDTYPEVIN, ligne.IDPRODUITS, ligne.IDZONE_VITICOLE].map(identifiantLie).join(';');
}

/** PRODUITS.TypeMLV ~= "V" : égalité souple WLangage (sans tenir compte de la casse ni des espaces de début et de fin). */
export function estProduitVin(typeMLV: string): boolean {
  return typeMLV.trim().toUpperCase() === 'V';
}

/**
 * Fiche type d'apport.AjouterModifier_Selection l. 64 (code l. 994-1010 du document) :
 * SI type de vin > 0 ET produit trouvé ET PAS PRODUITS.TypeMLV ~= "V" → OuiNon « Le produit sélectionné n'est pas
 * un produit vin, il ne peut être lié à un type de vin / Ajouter le produit sans type de vin? » ;
 * Oui → la ligne est ajoutée sans type de vin (nIdType = 0) ; Non → rien n'est ajouté (409 tant que non confirmé).
 * `typeMLV` absent : produit introuvable (« logiquement on devrait pas passer par là ») ; la règle ne s'applique pas,
 * la clé étrangère de la base refuse un produit inconnu (déduction).
 */
export function controlerProduitVin(ligne: Ligne, typeMLV: string | undefined, confirme: boolean): Ligne {
  if (identifiantLie(ligne.IDTYPEVIN) <= 0 || typeMLV === undefined || estProduitVin(typeMLV)) return ligne;
  if (!confirme) throw new ConfirmationRequise(QUESTION_PRODUIT_NON_VIN);
  return { ...ligne, IDTYPEVIN: 0 };
}

/**
 * Fiche type d'apport.AjouterModifier_Selection (l. 1012-1027 du document) : une ligne de même type de vin, produit et
 * zone déjà présente dans la composition n'est pas ajoutée (info « Cette ligne existe déjà ») ; refus 400.
 */
export function verifierLigneUnique(ligne: Ligne, autres: readonly Ligne[]): void {
  const cle = cleComposition(ligne);
  if (autres.some((autre) => cleComposition(autre) === cle)) throw new BusinessError('invalid', MESSAGE_LIGNE_EXISTANTE);
}

/** Le type de vin, le produit ou la zone changent : la ligne repasse par la sélection d'origine (AjouterModifier_Selection(nLigne)). */
export function cleModifiee(avant: Ligne, apres: Ligne): boolean {
  return cleComposition(avant) !== cleComposition(apres);
}
