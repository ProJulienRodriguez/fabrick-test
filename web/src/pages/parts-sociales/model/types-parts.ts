/*
 * Liste des types de parts sociales (Liste des types de parts sociales, modèle Modele_Table_Mere) et Fiche type part sociale
 * (Fiche type part sociale, modèle Modele_Fiche_Mere) : sélection des lignes, contrôle de la fiche et messages d'origine
 * (docs/origine/table_parts_types.md, docs/origine/fiche_parts_types.md). Fonctions pures.
 */
import type { PartsTypes } from '../../../entities/parts-types';
import { MESSAGE_CHAMPS_OBLIGATOIRES, basculerChoix, QUESTION_SUPPRESSION, SUPPRESSION_REFUSEE, VERBE_SUPPRESSION } from './codes-mouvements';
import { AUCUNE_LIGNE, SEUIL_OUVERTURE_LONGUE, deciderOuverture, questionOuvertureLongue, type DecisionOuverture, type ModeFicheMouvement } from './mouvements';

export { AUCUNE_LIGNE, SEUIL_OUVERTURE_LONGUE, deciderOuverture, questionOuvertureLongue, basculerChoix, MESSAGE_CHAMPS_OBLIGATOIRES, QUESTION_SUPPRESSION, SUPPRESSION_REFUSEE, VERBE_SUPPRESSION, type DecisionOuverture };

/** Mode d'ouverture de la fiche (sModeOuverture d'Ouvre_Fiche). */
export type ModeTypePart = ModeFicheMouvement;

/** Saisie de la fiche (rubriques de PARTS_TYPES) ; le prix unitaire est saisi en texte. */
export interface SaisieTypePart {
  CODE: string;
  LIBELLE: string;
  PU: string;
}

/** Identifiant d'une ligne de PARTS_TYPES, s'il est connu. */
export function idTypePart(ligne: PartsTypes): number | undefined {
  return ligne.IDPARTS_TYPE === undefined || ligne.IDPARTS_TYPE === null ? undefined : Number(ligne.IDPARTS_TYPE);
}

/**
 * Ordre d'affichage : identifiant croissant. Déduction : l'ordre de Req_Table_PARTS_TYPES n'est pas dans les
 * documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierTypesParts(lignes: readonly PartsTypes[]): PartsTypes[] {
  return [...lignes].sort((a, b) => (idTypePart(a) ?? 0) - (idTypePart(b) ?? 0));
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function choisisTypesDansLOrdre(lignes: readonly PartsTypes[], selection: readonly number[]): number[] {
  return lignes.map(idTypePart).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Libellé du nombre de types (colonne « Somme » du pied de table). */
export function libelleNombreTypes(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} type${nombre > 1 ? 's' : ''} de parts`;
}

/**
 * Controle_Fiche_Local (fiche_parts_types.md l. 744-747, règle sans identifiant) : CODE et LIBELLE obligatoires
 * (rubriques texte : vide = manquant). Le prix unitaire est facultatif. Renvoie le message d'origine, ou
 * `undefined` si la fiche est correcte.
 */
export function controlerFicheTypePart(saisie: Pick<SaisieTypePart, 'CODE' | 'LIBELLE'>): string | undefined {
  return saisie.CODE.trim() === '' || saisie.LIBELLE.trim() === '' ? MESSAGE_CHAMPS_OBLIGATOIRES : undefined;
}

/** Prix unitaire saisi (virgule ou point) ; vide → 0 (valeur par défaut du schéma), non numérique → `undefined`. */
export function prixSaisi(texte: string): number | undefined {
  const nettoye = texte.trim().replace(',', '.');
  if (nettoye === '') return 0;
  const nombre = Number(nettoye);
  return Number.isFinite(nombre) ? nombre : undefined;
}
