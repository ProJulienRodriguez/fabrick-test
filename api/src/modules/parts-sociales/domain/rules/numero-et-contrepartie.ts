import type { PartsHistoriqueMvt } from '../parts-historique-mvt';
import type { CodeMouvement } from './saisie-mouvement';

/*
 * Numéro d'ordre et mouvement de contrepartie. Le code d'origine (Trigger.Trigger_PARTS_HISTORIQUE_MVT,
 * Gestion_Parts_Sociales.Genere_Mouvement_Contre_Partie) n'est pas dans l'espace : seuls leurs noms sont cités
 * (procedures-2.md l. 889). Mise en œuvre standard décidée par le référent (DECISIONS.md, consigne du lot L11) :
 * - NUM_ORDRE = plus grand préfixe numérique existant + 1, suivi de « 1 » (mouvement principal) ;
 * - contrepartie = même préfixe suivi de « 2 », apporteur et contrepartie inversés, DEBIT et CREDIT permutés.
 * À relire par l'atelier métier et le PO (forme du numéro, champs recopiés).
 */

const CHIFFRES = /^\d+$/;

/** Préfixe d'un NUM_ORDRE (tout sauf le dernier caractère), s'il est numérique. */
export function prefixeNumerique(numOrdre: unknown): string | undefined {
  const texte = String(numOrdre ?? '');
  const prefixe = texte.slice(0, -1);
  return CHIFFRES.test(prefixe) ? prefixe : undefined;
}

/**
 * Préfixe du prochain mouvement : plus grand préfixe numérique existant + 1. Déduction : la largeur du plus grand préfixe
 * (zéros de tête) est gardée ; sans numéro existant, le préfixe vaut « 1 ».
 */
export function prochainPrefixe(numOrdres: readonly unknown[]): string {
  let plusGrand: string | undefined;
  for (const numOrdre of numOrdres) {
    const prefixe = prefixeNumerique(numOrdre);
    if (prefixe !== undefined && (plusGrand === undefined || BigInt(prefixe) > BigInt(plusGrand))) plusGrand = prefixe;
  }
  if (plusGrand === undefined) return '1';
  return (BigInt(plusGrand) + 1n).toString().padStart(plusGrand.length, '0');
}

export const numeroPrincipal = (prefixe: string): string => `${prefixe}1`;
export const numeroContrepartie = (prefixe: string): string => `${prefixe}2`;

/** Contrepartie à générer : code mouvement à contrepartie (PARTS_CODEMVT.CONTREPARTIE) et contrepartie renseignée. */
export function contrepartieAttendue(code: CodeMouvement | undefined, principal: Partial<PartsHistoriqueMvt>): boolean {
  return code?.contrepartie === true && Number(principal.IDAPPORTEURS_CONTREPARTIE ?? 0) > 0;
}

/**
 * Mouvement de contrepartie d'un principal : apporteur et contrepartie inversés, DEBIT et CREDIT permutés ; mêmes CAMPAGNE,
 * DATE_MVT, IDPARTS_TYPE, IDPARTS_CODEMVT, LIBELLE, NUM_FOLIO et OBSERVATION ; MOUVEMENT_VALIDE à faux.
 */
export function mouvementDeContrepartie(principal: Partial<PartsHistoriqueMvt>, prefixe: string): Partial<PartsHistoriqueMvt> {
  return {
    CAMPAGNE: principal.CAMPAGNE,
    NUM_ORDRE: numeroContrepartie(prefixe),
    NUM_FOLIO: principal.NUM_FOLIO,
    DATE_MVT: principal.DATE_MVT,
    IDPARTS_CODEMVT: principal.IDPARTS_CODEMVT,
    IDPARTS_TYPE: principal.IDPARTS_TYPE,
    IDAPPORTEURS: principal.IDAPPORTEURS_CONTREPARTIE,
    IDAPPORTEURS_CONTREPARTIE: principal.IDAPPORTEURS,
    DEBIT: principal.CREDIT ?? 0,
    CREDIT: principal.DEBIT ?? 0,
    LIBELLE: principal.LIBELLE,
    OBSERVATION: principal.OBSERVATION,
    MOUVEMENT_VALIDE: false,
  };
}
