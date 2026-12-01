/*
 * Gabarit de liste › « Garder » (Table / Table libre, WCP2_CWDTable.Garde_Filtre) : décision rendue avant de garder
 * les lignes sélectionnées. Fonction pure, sans appel à l'API (aucune route : api/src/modules/socle/CONTRAT.md,
 * DEC-28). La copie dans la grille de sélection ou la relecture filtrée de la liste reste à l'écran.
 *
 * Règles d'origine (textes et seuil de la consigne de l'équipe, qui cite docs/origine/procedures-6.md l. 254-339) :
 * - [COM-R320] onglet des données (nOnglet = 1), aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste
 *   en cours » (l. 286-287).
 * - [COM-R321] onglet des données, 1000 lignes sélectionnées ou plus → question « Vous avez demandé à garder N
 *   ligne(s). Cette opération peut être relativement longue. », réponses « Garder » et « Ne pas garder » ;
 *   « Ne pas garder » abandonne sans rien copier (l. 290-300).
 * - [COM-R322] onglet de sélection, aucune ligne sélectionnée dans la grille de sélection → même message (l. 326-327).
 * À reprendre : bouton par défaut de la question (l'origine n'est pas dans l'espace) : aucun bouton n'est mis en avant.
 */
import type { ActionDialogue } from './dialogues';

/** Onglet de la liste d'origine : 1 = données (grille), autre valeur = onglet de sélection. */
export type OngletGarder = number;

/** Onglet des données de l'origine (nOnglet = 1). */
export const ONGLET_DONNEES = 1;

/** Seuil d'origine de la question (borne incluse : >= 1000). */
export const SEUIL_GARDER_LONG = 1000;

/** Message d'origine sans ligne sélectionnée ([COM-R320], [COM-R322]). */
export const AUCUNE_LIGNE_A_GARDER = 'Aucune ligne sélectionnée dans la liste en cours';

/** Réponses d'origine de la question [COM-R321], dans l'ordre. */
export const REPONSE_GARDER = 'Garder';
export const REPONSE_NE_PAS_GARDER = 'Ne pas garder';
export type ReponseGarder = typeof REPONSE_GARDER | typeof REPONSE_NE_PAS_GARDER;

/** Décision de « Garder » : message d'erreur, question à poser, ou lignes gardées. */
export type DecisionGarder =
  | { readonly nature: 'erreur'; readonly message: string }
  | { readonly nature: 'question'; readonly question: string; readonly reponses: readonly ReponseGarder[] }
  | { readonly nature: 'garder' };

/** Texte d'origine de la question [COM-R321] pour `nombre` lignes sélectionnées. */
export function questionGarder(nombre: number): string {
  return `Vous avez demandé à garder ${nombre} ligne(s). Cette opération peut être relativement longue.`;
}

/** Décision de « Garder » d'après l'onglet affiché et le nombre de lignes sélectionnées dans sa grille. */
export function deciderGarder(onglet: OngletGarder, nombreSelectionnees: number): DecisionGarder {
  if (onglet === ONGLET_DONNEES) {
    // [COM-R320]
    if (nombreSelectionnees <= 0) return { nature: 'erreur', message: AUCUNE_LIGNE_A_GARDER };
    // [COM-R321]
    if (nombreSelectionnees >= SEUIL_GARDER_LONG) {
      return { nature: 'question', question: questionGarder(nombreSelectionnees), reponses: [REPONSE_GARDER, REPONSE_NE_PAS_GARDER] };
    }
    return { nature: 'garder' };
  }
  // [COM-R322]
  if (nombreSelectionnees <= 0) return { nature: 'erreur', message: AUCUNE_LIGNE_A_GARDER };
  return { nature: 'garder' };
}

/** Suite de la question [COM-R321] : « Garder » garde les lignes, « Ne pas garder » abandonne sans rien copier. */
export function repondreGarder(reponse: ReponseGarder): 'garder' | 'abandon' {
  return reponse === REPONSE_GARDER ? 'garder' : 'abandon';
}

/** Boutons de la question [COM-R321] pour le dialogue commun `DialogueMessage` (texte : `decision.question`). */
export function actionsQuestionGarder(auChoix: (suite: 'garder' | 'abandon') => void): ActionDialogue[] {
  const reponses: readonly ReponseGarder[] = [REPONSE_GARDER, REPONSE_NE_PAS_GARDER];
  return reponses.map((reponse) => ({
    nom: reponse,
    libelle: reponse,
    onClick: () => auChoix(repondreGarder(reponse)),
  }));
}
