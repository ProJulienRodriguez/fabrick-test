/*
 * Liste des libellés des mouvements (modèle Modele_Table_Mere) et Fiche libellé de mouvement (modèle Modele_Fiche_Mere) :
 * sélection des lignes et contrôle de la fiche (docs/origine/table_parts_libelle_mvt.md,
 * docs/origine/fiche_parts_libelle_mvt.md). Fonctions pures, sur le modèle des codes mouvements.
 */
import type { PartsLibelleMvt } from '../../../entities/parts-libelle-mvt';
import { MESSAGE_CHAMPS_OBLIGATOIRES, QUESTION_SUPPRESSION, SUPPRESSION_REFUSEE, VERBE_SUPPRESSION, basculerChoix } from './codes-mouvements';
import { AUCUNE_LIGNE, SEUIL_OUVERTURE_LONGUE, deciderOuverture, questionOuvertureLongue, rangFiche, type DecisionOuverture, type ModeFicheMouvement } from './mouvements';

export {
  AUCUNE_LIGNE,
  MESSAGE_CHAMPS_OBLIGATOIRES,
  QUESTION_SUPPRESSION,
  SEUIL_OUVERTURE_LONGUE,
  SUPPRESSION_REFUSEE,
  VERBE_SUPPRESSION,
  basculerChoix,
  deciderOuverture,
  questionOuvertureLongue,
  rangFiche,
  type DecisionOuverture,
};

/** Mode d'ouverture de la fiche (sModeOuverture d'Ouvre_Fiche). */
export type ModeLibelleMouvement = ModeFicheMouvement;

/** Saisie de la fiche (rubriques de PARTS_LIBELLE_MVT). */
export interface SaisieLibelleMouvement {
  CODE: string;
  LIBELLE: string;
}

/**
 * Controle_Fiche_Local (fiche_parts_libelle_mvt.md l. 744-747, règle sans identifiant) : CODE et LIBELLE obligatoires
 * (vide = manquant). Renvoie le message d'origine, ou `undefined` si la fiche est correcte.
 */
export function controlerFicheLibelleMouvement(saisie: SaisieLibelleMouvement): string | undefined {
  const manquant = saisie.CODE.trim() === '' || saisie.LIBELLE.trim() === '';
  return manquant ? MESSAGE_CHAMPS_OBLIGATOIRES : undefined;
}

/** Identifiant d'une ligne de PARTS_LIBELLE_MVT, s'il est connu. */
export function idLibelleMouvement(ligne: PartsLibelleMvt): number | undefined {
  return ligne.IDPARTS_LIBELLE_MVT === undefined || ligne.IDPARTS_LIBELLE_MVT === null ? undefined : Number(ligne.IDPARTS_LIBELLE_MVT);
}

/** Ordre d'affichage : identifiant croissant (déduction : l'ordre de la requête d'origine n'est pas dans les documents). */
export function trierLibellesMouvements(lignes: readonly PartsLibelleMvt[]): PartsLibelleMvt[] {
  return [...lignes].sort((a, b) => (idLibelleMouvement(a) ?? 0) - (idLibelleMouvement(b) ?? 0));
}

/** Identifiants choisis, dans l'ordre de la table. */
export function choisisDansLOrdre(lignes: readonly PartsLibelleMvt[], selection: readonly number[]): number[] {
  return lignes.map(idLibelleMouvement).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Libellé du nombre de libellés (colonne « Somme » du pied de table). */
export function libelleNombreLibelles(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} libellé${nombre > 1 ? 's' : ''} de mouvement`;
}
