/*
 * Règles d'affichage de la liste et de la fiche des mouvements de parts sociales (lot L11). Fonctions pures :
 * les règles d'enregistrement (champs obligatoires, dernier arrêté, solde de parts, numéro d'ordre, contrepartie)
 * sont portées par le serveur (CONTRAT-LOT.md) ; l'interface grise les champs comme lui et affiche ses messages.
 */

/** Mode d'ouverture de la fiche (sModeOuverture de la fenêtre d'origine). */
export type ModeFicheMouvement = 'Création' | 'Modif' | 'Visu';

/** Message d'origine sans ligne choisie (Ouvre_Fiche l. 52, Supprimer l. 40 : [PS-R4], [PS-R6]). */
export const AUCUNE_LIGNE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Seuil d'origine de la question avant d'ouvrir beaucoup de fiches (Ouvre_Fiche l. 62, borne incluse : >= 1000). */
export const SEUIL_OUVERTURE_LONGUE = 1000;

/** Message enregistré après une écriture réussie (convention de l'application). */
export const ENREGISTRE = 'Enregistré.';

/** Question d'origine [PS-R5] pour `nombre` fiches (Dialogue d'Ouvre_Fiche, réponses « Passer » / « Ne pas passer »). */
export function questionOuvertureLongue(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Décision d'ouverture de la fiche en modification ou consultation (Ouvre_Fiche, cas "Modif", "Visu"). */
export type DecisionOuverture = { nature: 'erreur'; message: string } | { nature: 'question'; question: string } | { nature: 'ouvrir' };

export function deciderOuverture(nombreChoisies: number): DecisionOuverture {
  // [PS-R4] aucune ligne sélectionnée → Erreur d'origine.
  if (nombreChoisies === 0) return { nature: 'erreur', message: AUCUNE_LIGNE };
  // [PS-R5] 1000 lignes ou plus → question ; « Ne pas passer » abandonne (RETOUR).
  if (nombreChoisies >= SEUIL_OUVERTURE_LONGUE) return { nature: 'question', question: questionOuvertureLongue(nombreChoisies) };
  return { nature: 'ouvrir' };
}

/** Question d'origine avant suppression (Supprimer, l. 578). */
export const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';

export type DecisionSuppression = { nature: 'erreur'; message: string } | { nature: 'question'; question: string };

/** Supprimer : [PS-R6] aucune ligne choisie → erreur ; sinon [PS-R7] question avant toute écriture. */
export function deciderSuppression(nombreChoisies: number): DecisionSuppression {
  if (nombreChoisies === 0) return { nature: 'erreur', message: AUCUNE_LIGNE };
  return { nature: 'question', question: QUESTION_SUPPRESSION };
}

/** Code mouvement tel que la fiche le lit (PARTS_CODEMVT.SENS, PARTS_CODEMVT.CONTREPARTIE). */
export interface CodeMouvementLu {
  SENS?: string;
  CONTREPARTIE?: boolean;
}

/** Champs saisissables d'après le code mouvement (Maj_champ, docs/origine/fiche_parts_historique_mvt.md l. 767-810). */
export interface ChampsSaisissables {
  debit: boolean;
  credit: boolean;
  contrepartie: boolean;
}

/**
 * Maj_champ : crédit saisissable si SENS = "C", débit sinon ; contrepartie si CONTREPARTIE ; sans code ou code
 * introuvable, aucun des trois. En consultation, l'origine ne change rien (« si mode ~= "Visu" alors retour ») :
 * l'appelant n'applique pas ce résultat en consultation, où tout est en lecture seule.
 */
export function champsSaisissables(code: CodeMouvementLu | undefined): ChampsSaisissables {
  if (!code) return { debit: false, credit: false, contrepartie: false };
  const auCredit = code.SENS === 'C';
  return { debit: !auCredit, credit: auCredit, contrepartie: code.CONTREPARTIE === true };
}

/** Un mouvement de contrepartie a un numéro d'ordre qui finit par « 2 » (RADAffiche l. 293). */
export function estContrepartie(numOrdre: string | undefined): boolean {
  return (numOrdre ?? '').endsWith('2');
}

/**
 * RADAffiche (l. 290-306) : à l'ouverture en modification d'un mouvement existant, un mouvement de contrepartie ou
 * validé passe en consultation, avec le message d'origine ; `undefined` : la modification reste possible.
 */
export function motifConsultationSeule(mouvement: { NUM_ORDRE?: string; MOUVEMENT_VALIDE?: boolean }): string | undefined {
  if (estContrepartie(mouvement.NUM_ORDRE)) return 'Mouvement de contrepartie (modification impossible)';
  if (mouvement.MOUVEMENT_VALIDE) return 'Mouvement validé (modification impossible)';
  return undefined;
}

/**
 * Dévalider..Visible (RADAffiche l. 291) : mouvement existant, validé, numéro d'ordre finissant par « 1 », fiche
 * ouverte en modification (mode initial).
 */
export function devalidationVisible(mouvement: { IDPARTS_HISTORIQUE?: number; NUM_ORDRE?: string; MOUVEMENT_VALIDE?: boolean } | undefined, modeInitial: ModeFicheMouvement): boolean {
  if (!mouvement?.IDPARTS_HISTORIQUE) return false;
  return mouvement.MOUVEMENT_VALIDE === true && (mouvement.NUM_ORDRE ?? '').endsWith('1') && modeInitial === 'Modif';
}

/**
 * Generation_Libelle_Auto (l. 945-950) : avec une contrepartie saisissable et les deux apporteurs choisis, le libellé
 * devient « <mouvement> de <code apporteur> à <code contrepartie> » ; sinon il ne change pas (`undefined`).
 */
export function libelleAutomatique(entree: { contrepartieSaisissable: boolean; idApporteur: number; idContrepartie: number; libelleMouvement: string; codeApporteur: string; codeContrepartie: string }): string | undefined {
  if (!entree.contrepartieSaisissable || entree.idApporteur <= 0 || entree.idContrepartie <= 0) return undefined;
  return `${entree.libelleMouvement} de ${entree.codeApporteur} à ${entree.codeContrepartie}`;
}

/** Rang borné d'une fiche dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans fiche. */
export function rangFiche(rang: number, total: number): number {
  if (total <= 0) return -1;
  return Math.min(Math.max(rang, 0), total - 1);
}
