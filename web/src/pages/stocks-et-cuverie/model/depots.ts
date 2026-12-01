/*
 * Liste des dépôts (modèle Modele_Table_Mere) et Fiche dépôt (modèle Modele_Fiche_Mere) : champs obligatoires,
 * saisies et corps envoyé (docs/origine/table_depots.md, docs/origine/fiche_depots.md).
 * Les messages et les contrôles de sélection sont ceux, identiques, des compteurs alcooliques (mêmes modèles d'origine).
 */
import type { Depots } from '../../../entities/depots';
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
export type ModeDepot = 'Création' | 'Modif' | 'Visu';

export const AUCUNE_LIGNE_DEPOT = AUCUNE_LIGNE_COMPTEUR;
export const QUESTION_SUPPRESSION_DEPOT = QUESTION_SUPPRESSION_COMPTEUR;
export const SUPPRESSION_REFUSEE_DEPOT = SUPPRESSION_REFUSEE_COMPTEUR;
export const SEUIL_DEPOTS_NOMBREUX = SEUIL_COMPTEURS_NOMBREUX;
export const CHAMPS_OBLIGATOIRES_DEPOT = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';
export const aucunDepotChoisi = aucunCompteurChoisi;
export const demandeConfirmationDepots = demandeConfirmationCompteurs;
export const questionDepotsNombreux = questionCompteursNombreux;
export const basculerDepot = basculerCompteur;
export const rangDepot = rangCompteur;

/** Identifiant d'une ligne de DEPOTS, s'il est connu. */
export function idDepot(ligne: Depots): number | undefined {
  return ligne.IDDEPOTS === undefined || ligne.IDDEPOTS === null ? undefined : Number(ligne.IDDEPOTS);
}

/** Ordre d'affichage : par identifiant croissant (déduction : l'ordre de la requête d'origine n'est pas dans les documents). */
export function trierDepots<T extends Depots>(lignes: readonly T[]): T[] {
  return [...lignes].sort((a, b) => (idDepot(a) ?? 0) - (idDepot(b) ?? 0));
}

/** Identifiants choisis, dans l'ordre de la table. */
export function depotsChoisisDansLOrdre(lignes: readonly Depots[], selection: readonly number[]): number[] {
  return lignes.map(idDepot).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Règle d'origine (Controle_Fiche_Local) : « * Code » et « * Libellé » sont obligatoires. */
export function champsDepotManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Valeurs saisies dans la fiche. */
export interface SaisiesDepot {
  CODE: string;
  LIBELLE: string;
  NOMPROPRIETAIRE: string;
  GEOLOCALISATION: string;
  OBSERVATION: string;
}

function texteDe(valeur: unknown): string {
  return typeof valeur === 'string' || typeof valeur === 'number' ? String(valeur) : '';
}

/** Saisies de la fiche pour une ligne lue (ou vides en création). */
export function saisiesDepot(fiche: Depots | undefined): SaisiesDepot {
  return {
    CODE: texteDe(fiche?.CODE),
    LIBELLE: texteDe(fiche?.LIBELLE),
    NOMPROPRIETAIRE: texteDe(fiche?.NOMPROPRIETAIRE),
    GEOLOCALISATION: texteDe(fiche?.GEOLOCALISATION),
    OBSERVATION: texteDe(fiche?.OBSERVATION),
  };
}

/** Corps envoyé à l'API : les cinq champs en texte (NOMPROPRIETAIRE, GEOLOCALISATION, OBSERVATION sont NOT NULL en base). */
export function corpsDepot(saisies: SaisiesDepot): Record<string, unknown> {
  return {
    CODE: saisies.CODE.trim(),
    LIBELLE: saisies.LIBELLE.trim(),
    NOMPROPRIETAIRE: saisies.NOMPROPRIETAIRE.trim(),
    GEOLOCALISATION: saisies.GEOLOCALISATION.trim(),
    OBSERVATION: saisies.OBSERVATION.trim(),
  };
}
