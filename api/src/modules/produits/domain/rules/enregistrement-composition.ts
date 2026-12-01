import type { ApporttypeProduitZonevitiTypevin } from '../apporttype-produit-zoneviti-typevin';
import { cleComposition, controlerProduitVin, identifiantLie, verifierLigneUnique } from './composition-produits';

type Ligne = Partial<ApporttypeProduitZonevitiTypevin>;

/** Écritures de RADApres_Enregistrement, dans l'ordre d'origine : modifications et suppressions, puis créations. */
export interface PlanComposition {
  modifications: Array<{ id: string; valeurs: Ligne }>;
  suppressions: string[];
  creations: Ligne[];
}

/** Lignes nouvelles : leur clé (type de vin, produit, zone) n'existe pas encore pour ce type d'apport. */
export function lignesNouvelles(lignes: readonly Ligne[], existantes: readonly Ligne[]): Ligne[] {
  const cles = new Set(existantes.map(cleComposition));
  return lignes.filter((ligne) => !cles.has(cleComposition(ligne)));
}

/**
 * Contrôles de la sélection (AjouterModifier_Selection) rejoués à l'enregistrement de la composition, sur les seules
 * lignes ajoutées ou dont la clé a changé (même moment qu'à l'origine) : produit vin (l. 64, confirmation), puis
 * doublon dans la composition (« Cette ligne existe déjà »). `typesMLV` : PRODUITS.TypeMLV lu par produit (absent :
 * produit introuvable).
 */
export function preparerComposition(
  lignes: readonly Ligne[],
  existantes: readonly Ligne[],
  typesMLV: ReadonlyMap<number, string>,
  confirme: boolean,
): Ligne[] {
  const cles = new Set(existantes.map(cleComposition));
  const preparees: Ligne[] = [];
  for (const ligne of lignes) {
    const nouvelle = !cles.has(cleComposition(ligne));
    const controlee = nouvelle ? controlerProduitVin(ligne, typesMLV.get(identifiantLie(ligne.IDPRODUITS)), confirme) : ligne;
    verifierLigneUnique(controlee, preparees);
    preparees.push(controlee);
  }
  return preparees;
}

/** Index de la première ligne de même clé (TableauCherche, tcLinéaire), -1 sinon. */
function indexDeLaCle(lignes: readonly Ligne[], cle: string): number {
  return lignes.findIndex((ligne) => cleComposition(ligne) === cle);
}

/**
 * Fiche type d'apport.RADApres_Enregistrement (code l. 1053-1086 du document) : chaque ligne enregistrée du type d'apport
 * retrouvée dans la composition (même type de vin, produit et zone) est mise à jour (DEGMINI, DEGMAXI, DEGOBL), les
 * autres sont supprimées ; les lignes de la composition non retrouvées sont créées, rattachées au type d'apport.
 */
export function planifierComposition(
  idApportType: number,
  existantes: readonly ApporttypeProduitZonevitiTypevin[],
  lignes: readonly Ligne[],
): PlanComposition {
  const misesAJour = new Set<number>();
  const plan: PlanComposition = { modifications: [], suppressions: [], creations: [] };
  for (const existante of existantes) {
    const id = String(existante.IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN);
    const index = indexDeLaCle(lignes, cleComposition(existante));
    if (index < 0) {
      plan.suppressions.push(id);
      continue;
    }
    const { DEGMINI, DEGMAXI, DEGOBL } = lignes[index];
    plan.modifications.push({ id, valeurs: { DEGMINI, DEGMAXI, DEGOBL } });
    misesAJour.add(index);
  }
  lignes.forEach((ligne, index) => {
    if (!misesAJour.has(index)) plan.creations.push({ ...ligne, IDAPPORT_TYPE: idApportType });
  });
  return plan;
}
