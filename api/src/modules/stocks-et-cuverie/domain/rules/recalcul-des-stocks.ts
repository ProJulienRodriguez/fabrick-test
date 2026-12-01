import { BusinessError } from '../../../../core/errors/business-error';

/*
 * « Recalcul des stocks » (Recalcul des stocks, procédure RAD_VALIDE, docs/origine/fen_recalcul_stocks.md l. 86-130 ;
 * docs/specs/fen_recalcul_stocks.md l. 65-66). Le dialogue choisit le point de départ du recalcul et le renvoie à son
 * appelant (nIDOPERATIONS_ENTETES : 0 = depuis la première opération, sinon l'inventaire choisi). Le recalcul lui-même
 * (Gestion_Stocks.Recalcule_Stocks) est l'opération POST /api/stocks_produits/recalculer du module propriétaire de
 * STOCKS_PRODUITS (operations-de-cave, DEC-32).
 */

/** Sel_Periode = 1 : depuis la première opération. */
export const PERIODE_PREMIERE_OPERATION = 1;
/** Sel_Periode = 2 : depuis un inventaire (Inventaire de départ). */
export const PERIODE_INVENTAIRE = 2;
export type Periode = typeof PERIODE_PREMIERE_OPERATION | typeof PERIODE_INVENTAIRE;

/**
 * Message de la cible (absent de l'origine) : à l'origine, aucun message n'est affiché, le combo des inventaires
 * s'ouvre et la saisie y reprend (ComboOuvre, RepriseSaisie). L'interface rouvre le choix de l'inventaire.
 */
export const MESSAGE_INVENTAIRE_NON_CHOISI = 'Choisissez un inventaire.';
/** Message de la cible (absent de l'origine) : identifiant reçu qui n'est pas un inventaire proposé par le combo. */
export const MESSAGE_INVENTAIRE_INTROUVABLE = 'Inventaire introuvable.';

/**
 * Règle de RAD_VALIDE (l. 7) et de Sel_Periode « À chaque modification » (l. 4), sans identifiant :
 * SI Sel_Periode = 2 ET Inventaire de départ..ValeurMémorisée < 1 → RepriseSaisie(Inventaire de départ) : le traitement s'arrête.
 * Un inventaire absent (null) vaut 0 (déduction : valeur mémorisée d'un combo sans sélection).
 */
export function verifierInventaireChoisi(periode: Periode, idInventaire: number | null | undefined): void {
  if (periode === PERIODE_INVENTAIRE && (idInventaire ?? 0) < 1) {
    throw new BusinessError('invalid', MESSAGE_INVENTAIRE_NON_CHOISI);
  }
}

/**
 * sPeriode de RAD_VALIDE : « L'inventaire : '<valeur affichée>' » si Sel_Periode = 2, « La première opération » sinon.
 */
export function libellePeriode(periode: Periode, libelleInventaire: string): string {
  return periode === PERIODE_INVENTAIRE ? `L'inventaire : '${libelleInventaire}'` : 'La première opération';
}

/**
 * Règle de RAD_VALIDE (l. 24), sans identifiant : Dialogue("Confirmez-vous le recalcul des stocks depuis : %1",
 * sPeriode) ; « Annuler » (2) → RETOUR, rien n'est renvoyé. Question posée par l'interface (409 confirmation_requise).
 */
export function questionRecalcul(sPeriode: string): string {
  return `Confirmez-vous le recalcul des stocks depuis : ${sPeriode}`;
}

/** nIDOPERATIONS_ENTETES renvoyé : 0 si Sel_Periode = 1, l'inventaire choisi sinon. */
export function pointDeDepart(periode: Periode, idInventaire: number | null | undefined): number {
  return periode === PERIODE_PREMIERE_OPERATION ? 0 : (idInventaire ?? 0);
}
