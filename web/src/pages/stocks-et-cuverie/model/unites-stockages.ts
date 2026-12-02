/*
 * Liste des unités de stockages (modèle Modele_Table_Mere) et Fiche unité de stockage (modèle Modele_Fiche_Mere) :
 * champs obligatoires, saisies et corps envoyé (docs/origine/table_unites_stockages.md, docs/origine/fiche_unites_stockages.md).
 * Les messages et les contrôles de sélection sont ceux, identiques, des compteurs alcooliques (mêmes modèles d'origine).
 */
import type { UnitesStockages } from '../../../entities/unites-stockages';
import {
  AUCUNE_LIGNE_COMPTEUR,
  QUESTION_SUPPRESSION_COMPTEUR,
  SEUIL_COMPTEURS_NOMBREUX,
  SUPPRESSION_REFUSEE_COMPTEUR,
  aucunCompteurChoisi,
  basculerCompteur,
  demandeConfirmationCompteurs,
  questionCompteursNombreux,
  rangCompteur,
} from './compteurs-alcool';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeUnite = 'Création' | 'Modif' | 'Visu';

export const AUCUNE_LIGNE_UNITE = AUCUNE_LIGNE_COMPTEUR;
export const QUESTION_SUPPRESSION_UNITE = QUESTION_SUPPRESSION_COMPTEUR;
export const SUPPRESSION_REFUSEE_UNITE = SUPPRESSION_REFUSEE_COMPTEUR;
export const SEUIL_UNITES_NOMBREUSES = SEUIL_COMPTEURS_NOMBREUX;
export const CHAMPS_OBLIGATOIRES_UNITE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';
export const aucuneUniteChoisie = aucunCompteurChoisi;
export const demandeConfirmationUnites = demandeConfirmationCompteurs;
export const questionUnitesNombreuses = questionCompteursNombreux;
export const basculerUnite = basculerCompteur;
export const rangUnite = rangCompteur;

/** Identifiant d'une ligne de UNITES_STOCKAGES, s'il est connu. */
export function idUnite(ligne: UnitesStockages): number | undefined {
  return ligne.IDUNITES_STOCKAGES === undefined || ligne.IDUNITES_STOCKAGES === null ? undefined : Number(ligne.IDUNITES_STOCKAGES);
}

/** Ordre d'affichage : par identifiant croissant (déduction : l'ordre de la requête d'origine n'est pas dans les documents). */
export function trierUnites<T extends UnitesStockages>(lignes: readonly T[]): T[] {
  return [...lignes].sort((a, b) => (idUnite(a) ?? 0) - (idUnite(b) ?? 0));
}

/** Identifiants choisis, dans l'ordre de la table. */
export function unitesChoisiesDansLOrdre(lignes: readonly UnitesStockages[], selection: readonly number[]): number[] {
  return lignes.map(idUnite).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Règle d'origine (Controle_Fiche_Local) : « * Code » et « * Libellé » sont obligatoires. */
export function champsUniteManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Valeurs saisies dans la fiche. */
export interface SaisiesUnite {
  CODE_UNITE: string;
  LIBELLE: string;
}

function texteDe(valeur: unknown): string {
  return typeof valeur === 'string' || typeof valeur === 'number' ? String(valeur) : '';
}

/** Saisies de la fiche pour une ligne lue (ou vides en création). */
export function saisiesUnite(fiche: UnitesStockages | undefined): SaisiesUnite {
  return { CODE_UNITE: texteDe(fiche?.CODE_UNITE), LIBELLE: texteDe(fiche?.LIBELLE) };
}

/** Corps envoyé à l'API : code et libellé rognés. */
export function corpsUnite(saisies: SaisiesUnite): Record<string, unknown> {
  return { CODE_UNITE: saisies.CODE_UNITE.trim(), LIBELLE: saisies.LIBELLE.trim() };
}
