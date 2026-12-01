/*
 * Historique des opérations supprimées : lignes affichées (requête de la liste et calcul de chaque ligne
 * de l'écran d'origine), période « Du » / « Au », recherche, tri et ruptures par opération.
 * Fonctions pures : la page fournit les données lues par les ports.
 */
import type { OperationsEntetesSupprimees } from '../../../entities/operations-entetes-supprimees';
import type { OperationsLignesSupprimees } from '../../../entities/operations-lignes-supprimees';
import { CATEGORIE_PRODUIT_ALCOOL } from './categories-produits';
import { estUnLiquide, type Periode, type ProduitTypeMLV } from './historique';

/** Une ligne de l'historique des suppressions : la ligne supprimée et l'en-tête de son opération supprimée. */
export interface LigneSupprimee {
  ligne: OperationsLignesSupprimees;
  entete: OperationsEntetesSupprimees | undefined;
  /** Colonne « Alcool puissance » (calculée à l'affichage de la ligne). */
  alcool: number;
}

/** Rupture par opération (`HautRupture1`) : les lignes d'une même opération supprimée. */
export interface GroupeSupprime {
  idOperation: number | undefined;
  entete: OperationsEntetesSupprimees | undefined;
  lignes: LigneSupprimee[];
}

/** Texte décimal tel que l'API le renvoie (« 10.500000 », « -3 ») : signe, chiffres, point décimal facultatif. */
const TEXTE_DECIMAL = /^[-+]?\d+(?:\.\d+)?$/;

/** Nombre lu depuis un nombre ou un texte décimal valide de l'API ; 0 pour toute autre valeur. */
function nombre(valeur: unknown): number {
  if (typeof valeur === 'string') {
    const texte = valeur.trim();
    return TEXTE_DECIMAL.test(texte) ? Number(texte) : 0;
  }
  return typeof valeur === 'number' && Number.isFinite(valeur) ? valeur : 0;
}

/** Arrondi à 4 décimales (`Arrondi(…, 4)`). */
function arrondi4(valeur: number): number {
  return Math.round(valeur * 10000) / 10000;
}

/**
 * Origine (affichage de chaque ligne de la table) : la quantité est celle d'entrée ou de sortie selon le
 * sens ; une quantité en bouteilles passe en hl (capacité en litres / 100) ; un produit de catégorie alcool
 * prend sa quantité ; sinon, avec un degré et une quantité non nuls, liquide : qté × degré / 100,
 * solide : qté × degré / 10 (en tonnes), arrondi à 4 décimales ; 0 dans les autres cas.
 */
export function alcoolPuissanceSupprimee(ligne: OperationsLignesSupprimees, produit: ProduitTypeMLV | undefined): number {
  let quantite = nombre(ligne.PRODUIT_ENTREE === true ? ligne.QTE_ENTREE : ligne.QTE_SORTIE);
  const capacite = nombre(ligne.CAPACITE_BOUTEILLE);
  if (capacite > 0) quantite = (quantite * capacite) / 100;
  // Hypothèse (registre, lot L2) : catégorie « alcool » inconnue, la règle de la catégorie ne s'applique pas.
  if (CATEGORIE_PRODUIT_ALCOOL !== undefined && ligne.ID_CATEGORIE_PRODUIT === CATEGORIE_PRODUIT_ALCOOL) return quantite;
  const degre = nombre(ligne.DEGRE);
  if (degre === 0 || quantite === 0) return 0;
  return estUnLiquide(produit?.TypeMLV) ? arrondi4((quantite * degre) / 100) : arrondi4((quantite * degre) / 10);
}

/** Lignes supprimées, chacune avec l'en-tête supprimé de son opération et son alcool puissance. */
export function construireLignesSupprimees(
  lignes: readonly OperationsLignesSupprimees[],
  entetes: readonly OperationsEntetesSupprimees[],
  produits: readonly ProduitTypeMLV[],
): LigneSupprimee[] {
  const parId = new Map(entetes.map((entete) => [entete.IDOPERATIONS_ENTETES, entete]));
  return lignes.map((ligne) => {
    const produit = produits.find((p) => p.IDPRODUITS !== undefined && p.IDPRODUITS === ligne.IDPRODUITS);
    return { ligne, entete: parId.get(ligne.IDOPERATIONS_ENTETES), alcool: alcoolPuissanceSupprimee(ligne, produit) };
  });
}

/**
 * Origine (paramètres PDATE_MVT_DU et PDATE_MVT_AU de la requête) : une date vide ne filtre pas ; « Du »
 * commence à 0 h et « Au » finit à 23 h 59, la comparaison porte donc sur le jour du mouvement.
 */
export function supprimeeDansLaPeriode(ligne: LigneSupprimee, periode: Periode): boolean {
  const jour = (ligne.entete?.DATE_MVT ?? '').slice(0, 10);
  if (periode.du && jour < periode.du) return false;
  return !(periode.au && jour > periode.au);
}

/** Recherche ajoutée par la maquette : numéro d'opération, produit ou cuve contenant le texte. */
export function supprimeeCorrespond(ligne: LigneSupprimee, recherche: string): boolean {
  const texte = recherche.trim().toLowerCase();
  if (!texte) return true;
  return [ligne.entete?.NUM_OPERATION, ligne.ligne.LIBELLE_PRODUIT, ligne.ligne.LIBELLE_CUVE].some((valeur) => (valeur ?? '').toLowerCase().includes(texte));
}

/**
 * Tri de la liste : numéro d'opération croissant (tri indiqué par la maquette, la requête d'origine n'est
 * pas fournie), lignes en entrée d'abord, puis par identifiant de ligne. Déduction : la rupture par
 * opération suppose les lignes d'une opération contiguës.
 */
export function trierLignesSupprimees(lignes: readonly LigneSupprimee[]): LigneSupprimee[] {
  return [...lignes].sort((a, b) => {
    const numero = (a.entete?.NUM_OPERATION ?? '').localeCompare(b.entete?.NUM_OPERATION ?? '');
    if (numero !== 0) return numero;
    const sens = Number(b.ligne.PRODUIT_ENTREE === true) - Number(a.ligne.PRODUIT_ENTREE === true);
    if (sens !== 0) return sens;
    return nombre(a.ligne.IDOPERATIONS_LIGNES) - nombre(b.ligne.IDOPERATIONS_LIGNES);
  });
}

/** Origine (rupture sur le numéro d'opération) : lignes triées regroupées par opération, dans l'ordre. */
export function regrouperLignesSupprimees(lignes: readonly LigneSupprimee[]): GroupeSupprime[] {
  const groupes: GroupeSupprime[] = [];
  for (const ligne of lignes) {
    const id = ligne.ligne.IDOPERATIONS_ENTETES;
    const dernier = groupes.length > 0 ? groupes[groupes.length - 1] : undefined;
    if (dernier && dernier.idOperation === id) {
      dernier.lignes.push(ligne);
    } else {
      groupes.push({ idOperation: id, entete: ligne.entete, lignes: [ligne] });
    }
  }
  return groupes;
}
