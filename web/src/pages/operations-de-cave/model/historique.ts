/*
 * Historique des opérations : construction des lignes affichées (procédure `RAD_AFFICHE` de l'écran
 * d'origine), période (`Calcule_Periode`), ruptures par opération et fiche de chaque type d'opération
 * (« Modifier », `Modifier_operation`). Fonctions pures : la page fournit les données lues par les ports
 * et la date du jour.
 */
import type { OperationsEntetes } from '../../../entities/operations-entetes';
import type { OperationsLignes } from '../../../entities/operations-lignes';
import { CATEGORIE_PRODUIT_ALCOOL } from './categories-produits';

/** Types d'opération (constantes `nOperation_*` de l'origine, CONTRAT-LOT.md). */
export const TYPE_OPERATION = {
  inventaire: 1,
  apport: 2,
  achat: 3,
  relogementEntree: 4,
  distillation: 5,
  repasse: 6,
  dilutionAlcoolique: 7,
  embouteillage: 8,
  regularisation: 9,
  relogementSortie: 10,
  vente: 11,
} as const;

/** Page de saisie de chaque type d'opération modifiable (`sfiche` de `Modifier_operation`). */
const FICHES: Readonly<Record<number, string>> = {
  [TYPE_OPERATION.apport]: 'operation-d-apport',
  [TYPE_OPERATION.achat]: 'operation-d-achat',
  [TYPE_OPERATION.relogementEntree]: 'operation-de-relogement-entree',
  [TYPE_OPERATION.distillation]: 'operation-de-distillation',
  [TYPE_OPERATION.repasse]: 'operation-de-repasse',
  [TYPE_OPERATION.dilutionAlcoolique]: 'operation-de-dilution-alcoolique',
  [TYPE_OPERATION.embouteillage]: 'operation-d-embouteillage',
  [TYPE_OPERATION.regularisation]: 'operation-de-regularisation',
  [TYPE_OPERATION.relogementSortie]: 'operation-de-relogement-sortie',
  [TYPE_OPERATION.vente]: 'operation-de-vente',
};

/** Issue du choix de la fiche à ouvrir pour modifier une opération (`selon table.IDTYPE_OPERATION`). */
export type FicheOperation = { statut: 'fiche'; route: string } | { statut: 'inventaire' } | { statut: 'inconnu' };

/** Origine (`Modifier_operation`) : page de l'opération selon son type ; l'inventaire et un type inconnu sont refusés. */
export function ficheDuType(idTypeOperation: number | undefined): FicheOperation {
  if (idTypeOperation === TYPE_OPERATION.inventaire) return { statut: 'inventaire' };
  const route = idTypeOperation === undefined ? undefined : FICHES[idTypeOperation];
  return route ? { statut: 'fiche', route } : { statut: 'inconnu' };
}

/** Origine : l'information sur les compteurs alcooliques précède la modification d'une distillation ou d'une repasse. */
export function modifieLesCompteurs(idTypeOperation: number | undefined): boolean {
  return idTypeOperation === TYPE_OPERATION.distillation || idTypeOperation === TYPE_OPERATION.repasse;
}

/** Ce qu'il faut d'un produit pour savoir s'il est liquide (`Renvoyer_Produit_Est_un_Liquide`). */
export interface ProduitTypeMLV {
  IDPRODUITS?: number;
  TypeMLV?: string;
}

/*
 * Types « marcs » et « autres solides » (`sTypeProduitMLVA_Marcs`, `sTypeProduitMLVA_AutresSolide`).
 * Déduction : « M » et « S », d'après les valeurs du sélecteur « Type Marc / Lie / Vin / Autres » du lot
 * (M, L, V, « S;F » solides et fluides) ; à confirmer par l'expert WinDev (sources des constantes absentes).
 */
const TYPES_NON_LIQUIDES = ['M', 'S'];

/** Origine (`Renvoyer_Produit_Est_un_Liquide`) : liquide sauf marcs et autres solides. */
export function estUnLiquide(typeMLV: string | undefined): boolean {
  return !TYPES_NON_LIQUIDES.includes(typeMLV ?? '');
}

/** Une ligne de l'historique : la ligne d'opération et l'en-tête de son opération. */
export interface LigneHistorique {
  ligne: OperationsLignes;
  entete: OperationsEntetes | undefined;
  /** Alcool puissance de la ligne en entrée (colonne « Alcool puissance entrée »). */
  alcoolEntree: number | undefined;
  /** Alcool puissance de la ligne en sortie (colonne « Alcool puissance sortie »). */
  alcoolSortie: number | undefined;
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
 * Origine (`RAD_AFFICHE`, boucle sur les lignes) : alcool puissance de la ligne. On part de l'alcool saisi
 * (entrée ou sortie) ; une quantité en bouteilles passe en hl (capacité en litres / 100) ; sans alcool
 * saisi, un produit de catégorie alcool prend sa quantité, sinon le degré donne l'alcool (liquide :
 * qté × degré / 100 ; solide : qté × degré / 10, en tonnes), arrondi à 4 décimales.
 */
export function alcoolPuissance(ligne: OperationsLignes, produit: ProduitTypeMLV | undefined): number {
  const entree = ligne.PRODUIT_ENTREE === true;
  let alcool = nombre(entree ? ligne.QTE_ALCOOL_ENTREE : ligne.QTE_ALCOOL_SORTIE);
  let quantite = nombre(entree ? ligne.QTE_ENTREE : ligne.QTE_SORTIE);
  const capacite = nombre(ligne.CAPACITE_BOUTEILLE);
  if (capacite > 0) quantite = (quantite * capacite) / 100;
  if (alcool !== 0) return alcool;
  // Hypothèse (registre, lot L2) : catégorie « alcool » inconnue, la règle de la catégorie ne s'applique pas.
  if (CATEGORIE_PRODUIT_ALCOOL !== undefined && ligne.ID_CATEGORIE_PRODUIT === CATEGORIE_PRODUIT_ALCOOL) return quantite;
  const degre = nombre(ligne.DEGRE);
  if (degre === 0 || quantite === 0) return alcool;
  alcool = estUnLiquide(produit?.TypeMLV) ? arrondi4((quantite * degre) / 100) : arrondi4((quantite * degre) / 10);
  return alcool;
}

/** Origine (`RAD_AFFICHE`) : lignes de l'historique, chacune avec l'en-tête de son opération. */
export function construireLignes(
  lignes: readonly OperationsLignes[],
  entetes: readonly OperationsEntetes[],
  produits: readonly ProduitTypeMLV[],
): LigneHistorique[] {
  const parId = new Map(entetes.map((entete) => [entete.IDOPERATIONS_ENTETES, entete]));
  return lignes.map((ligne) => {
    const produit = produits.find((p) => p.IDPRODUITS !== undefined && p.IDPRODUITS === ligne.IDPRODUITS);
    const alcool = alcoolPuissance(ligne, produit);
    const entree = ligne.PRODUIT_ENTREE === true;
    return {
      ligne,
      entete: parId.get(ligne.IDOPERATIONS_ENTETES),
      alcoolEntree: entree ? alcool : undefined,
      alcoolSortie: entree ? undefined : alcool,
    };
  });
}

/** Choix du sélecteur de période (`Sel_periode`), valeurs de `Calcule_Periode`. */
export const PERIODES = [
  { valeur: 1, libelle: 'Journée en cours' },
  { valeur: 2, libelle: 'Semaine en cours' },
  { valeur: 3, libelle: 'Mois en cours' },
  { valeur: 4, libelle: 'Trimestre en cours' },
  { valeur: 5, libelle: 'Campagne en cours' },
  { valeur: 6, libelle: 'Saisie libre' },
] as const;

/** Période choisie à l'ouverture (`Sel_periode=5`). */
export const PERIODE_OUVERTURE = 5;
/** Seule la saisie libre rend les dates saisissables (`GP_PERIODE..grise=(Sel_periode<>6)`). */
export const PERIODE_SAISIE_LIBRE = 6;

/** Dates « Du » et « Au » (AAAA-MM-JJ, champs date). */
export interface Periode {
  du: string;
  au: string;
}

function deuxChiffres(valeur: number): string {
  return String(valeur).padStart(2, '0');
}

function jourIso(annee: number, mois: number, jour: number): string {
  // Date normalisée (jour 0 = dernier jour du mois précédent), comme `dDate..Jour--` de l'origine.
  const date = new Date(annee, mois - 1, jour);
  return `${date.getFullYear()}-${deuxChiffres(date.getMonth() + 1)}-${deuxChiffres(date.getDate())}`;
}

/**
 * Origine (`Calcule_Periode`) : dates de la période choisie, d'après la date du jour ; `undefined` quand
 * la période ne se calcule pas (saisie libre : les dates saisies restent).
 */
export function calculerPeriode(choix: number, maintenant: Date): Periode | undefined {
  const annee = maintenant.getFullYear();
  const mois = maintenant.getMonth() + 1;
  const jour = maintenant.getDate();
  switch (choix) {
    case 1:
      return { du: jourIso(annee, mois, jour), au: jourIso(annee, mois, jour) };
    case 2: {
      // Semaine ISO 8601 : du lundi au dimanche.
      const decalage = (maintenant.getDay() + 6) % 7;
      return { du: jourIso(annee, mois, jour - decalage), au: jourIso(annee, mois, jour - decalage + 6) };
    }
    case 3:
      return { du: jourIso(annee, mois, 1), au: jourIso(annee, mois + 1, 0) };
    case 4: {
      const premierMois = Math.floor((mois - 1) / 3) * 3 + 1;
      return { du: jourIso(annee, premierMois, 1), au: jourIso(annee, premierMois + 3, 0) };
    }
    default:
      /*
       * 5 « Campagne en cours » : du 1er août de l'année de la campagne en cours (`Variables.nCampagneEnCours`)
       * au 31 juillet suivant. À reprendre : la campagne en cours n'est lue par aucun port du contrat ;
       * les dates restent vides, la liste n'est alors pas filtrée sur la période (comme à l'origine).
       * 6 « Saisie libre » : rien à calculer.
       */
      return undefined;
  }
}

/** Partie date (AAAA-MM-JJ) d'une date ISO de l'API. */
function jourDe(valeur: string | undefined): string {
  return (valeur ?? '').slice(0, 10);
}

/**
 * Origine (`RAD_AFFICHE`, paramètres PDATE_MVT_DU et PDATE_MVT_AU) : une date vide ne filtre pas ; « Du »
 * commence à 0 h et « Au » finit à 23 h 59, la comparaison porte donc sur le jour du mouvement.
 */
export function dansLaPeriode(ligne: LigneHistorique, periode: Periode): boolean {
  const jour = jourDe(ligne.entete?.DATE_MVT);
  if (periode.du && jour < periode.du) return false;
  return !(periode.au && jour > periode.au);
}

/** Recherche ajoutée par la maquette : numéro d'opération, produit ou cuve contenant le texte. */
export function correspondALaRecherche(ligne: LigneHistorique, recherche: string): boolean {
  const texte = recherche.trim().toLowerCase();
  if (!texte) return true;
  return [ligne.entete?.NUM_OPERATION, ligne.ligne.LIBELLE_PRODUIT, ligne.ligne.LIBELLE_CUVE].some((valeur) =>
    (valeur ?? '').toLowerCase().includes(texte),
  );
}

function comparerTexte(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

/**
 * Origine (`TableTrie(Table, "-NUM_OPERATION", "-PRODUIT_ENTREE", "IDOPERATIONS_LIGNES")`) : numéro
 * d'opération décroissant, lignes en entrée d'abord, puis par identifiant de ligne. Déduction : le même
 * ordre sert à l'ouverture (requête d'origine non fournie).
 */
export function trierLignes(lignes: readonly LigneHistorique[]): LigneHistorique[] {
  return [...lignes].sort((a, b) => {
    const numero = comparerTexte(b.entete?.NUM_OPERATION ?? '', a.entete?.NUM_OPERATION ?? '');
    if (numero !== 0) return numero;
    const sens = Number(b.ligne.PRODUIT_ENTREE === true) - Number(a.ligne.PRODUIT_ENTREE === true);
    if (sens !== 0) return sens;
    return nombre(a.ligne.IDOPERATIONS_LIGNES) - nombre(b.ligne.IDOPERATIONS_LIGNES);
  });
}

/** Rupture par opération (`HautRupture1`) : les lignes d'une même opération. */
export interface GroupeOperation {
  idOperation: number | undefined;
  entete: OperationsEntetes | undefined;
  lignes: LigneHistorique[];
}

/** Origine (rupture sur le numéro d'opération) : lignes triées regroupées par opération, dans l'ordre. */
export function regrouperParOperation(lignes: readonly LigneHistorique[]): GroupeOperation[] {
  const groupes: GroupeOperation[] = [];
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
