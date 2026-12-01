/*
 * Liste des codes mouvements (Liste des codes mouvements, modèle Modele_Table_Mere) et Fiche code mouvement
 * (Fiche code mouvement, modèle Modele_Fiche_Mere) : sélection des lignes, contrôle de la fiche et messages d'origine
 * (docs/origine/table_parts_codemvt.md, docs/origine/fiche_parts_codemvt.md). Fonctions pures.
 */
import type { PartsCodemvt } from '../../../entities/parts-codemvt';
import { AUCUNE_LIGNE, SEUIL_OUVERTURE_LONGUE, deciderOuverture, questionOuvertureLongue, type DecisionOuverture, type ModeFicheMouvement } from './mouvements';

export { AUCUNE_LIGNE, SEUIL_OUVERTURE_LONGUE, deciderOuverture, questionOuvertureLongue, type DecisionOuverture };

/** Mode d'ouverture de la fiche (sModeOuverture d'Ouvre_Fiche). */
export type ModeCodeMouvement = ModeFicheMouvement;

/** Sens d'écriture admis (Controle_Fiche_Local : PARTS_CODEMVT.SENS DANS ("D","C")). */
export const SENS_VALIDES: readonly string[] = ['D', 'C'];

/**
 * Message d'origine de Controle_Champ_Obligatoire (nRetour = 0), sans le titre du module ; affiché sur une ligne
 * (deux lignes à l'origine), comme la fiche de l'historique.
 */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Toast d'origine de RADAffiche_Local (fiche_parts_codemvt.md l. 785). */
export const MESSAGE_MOUVEMENTE = 'Mouvementé (modification impossible)';

/** Question d'origine de Supprimer, volet « Liste » (table_parts_codemvt.md l. 561-562) et son verbe. */
export const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION = 'Supprimer';

/** Message d'origine de Supprimer (Info, table_parts_codemvt.md l. 601) quand la base refuse une suppression. */
export const SUPPRESSION_REFUSEE = 'La suppression a été refusé.';

/** Saisie de la fiche (rubriques de PARTS_CODEMVT). */
export interface SaisieCodeMouvement {
  CODE: string;
  LIBELLE: string;
  SENS: string;
  CONTREPARTIE: boolean;
}

/**
 * Controle_Fiche_Local (fiche_parts_codemvt.md l. 744-755, règle sans identifiant) : CODE et LIBELLE obligatoires
 * (Controle_Champ_Obligatoire_Unitaire, rubriques texte : vide = manquant) ; SENS doit valoir « D » ou « C »
 * (sinon nRetour = 0). Renvoie le message d'origine, ou `undefined` si la fiche est correcte.
 */
export function controlerFicheCodeMouvement(saisie: SaisieCodeMouvement): string | undefined {
  const manquant = saisie.CODE.trim() === '' || saisie.LIBELLE.trim() === '';
  const sensInvalide = !SENS_VALIDES.includes(saisie.SENS);
  return manquant || sensInvalide ? MESSAGE_CHAMPS_OBLIGATOIRES : undefined;
}

/**
 * RADAffiche_Local (fiche_parts_codemvt.md l. 782-787, règle sans identifiant) : un code existant (identifiant > 0),
 * affiché en modification (`~=` : égalité sans tenir compte de la casse), et porté par au moins un mouvement de
 * PARTS_HISTORIQUE_MVT passe en consultation avec « Mouvementé (modification impossible) ».
 */
export function estMouvemente(idCode: number | undefined, mode: string, mouvements: ReadonlyArray<{ IDPARTS_CODEMVT?: number }>): boolean {
  if (idCode === undefined || idCode <= 0) return false;
  if (mode.toLowerCase() !== 'modif') return false;
  return mouvements.some((m) => m.IDPARTS_CODEMVT === idCode);
}

/** Identifiant d'une ligne de PARTS_CODEMVT, s'il est connu. */
export function idCodeMouvement(ligne: PartsCodemvt): number | undefined {
  return ligne.IDPARTS_CODEMVT === undefined || ligne.IDPARTS_CODEMVT === null ? undefined : Number(ligne.IDPARTS_CODEMVT);
}

/**
 * Ordre d'affichage : identifiant croissant. Déduction : l'ordre de Req_Table_PARTS_CODEMVT n'est pas dans les
 * documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierCodesMouvements(lignes: readonly PartsCodemvt[]): PartsCodemvt[] {
  return [...lignes].sort((a, b) => (idCodeMouvement(a) ?? 0) - (idCodeMouvement(b) ?? 0));
}

/** Table multisélection : un clic choisit la seule ligne cliquée ; Ctrl+clic l'ajoute au choix ou l'en retire. */
export function basculerChoix(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function choisisDansLOrdre(lignes: readonly PartsCodemvt[], selection: readonly number[]): number[] {
  return lignes.map(idCodeMouvement).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Libellé du nombre de codes (colonne « Somme » du pied de table). */
export function libelleNombreCodes(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} code${nombre > 1 ? 's' : ''} mouvement${nombre > 1 ? 's' : ''}`;
}
