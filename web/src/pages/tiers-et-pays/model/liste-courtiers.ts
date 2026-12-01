/*
 * Liste des courtiers (Liste des courtiers) et fiche courtier (Fiche courtier) : mêmes modèles WinDev que PAYS
 * (docs/origine/table_courtiers.md, docs/origine/fiche_courtiers.md). Les fonctions génériques viennent de liste-pays.ts.
 */
import type { Courtiers } from '../../../entities/courtiers';

export type ModeCourtier = 'Création' | 'Modif' | 'Visu';

/**
 * Message de décision L7 (DECISIONS.md) pour Controle_Fiche_Local (Fiche courtier) : CODE et RAISON_SOCIALE obligatoires.
 */
export const MESSAGE_CHAMPS_OBLIGATOIRES_COURTIER = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Identifiant d'une ligne de COURTIERS, s'il est connu. */
export function idCourtier(ligne: Courtiers): number | undefined {
  return ligne.IDCOURTIERS === undefined || ligne.IDCOURTIERS === null ? undefined : Number(ligne.IDCOURTIERS);
}

/**
 * Ordre d'affichage : par identifiant croissant. Déduction : l'ordre de la requête d'origine n'est pas dans les
 * documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierCourtiers(lignes: readonly Courtiers[]): Courtiers[] {
  return [...lignes].sort((a, b) => (idCourtier(a) ?? 0) - (idCourtier(b) ?? 0));
}

/** Identifiants choisis, dans l'ordre de la table : ce sont les fiches que la fiche parcourt. */
export function courtiersChoisisDansLOrdre(lignes: readonly Courtiers[], selection: readonly number[]): number[] {
  const choisis = new Set(selection);
  return lignes.map(idCourtier).filter((id): id is number => id !== undefined && choisis.has(id));
}

/**
 * Controle_Fiche_Local (Fiche courtier) : Controle_Champ_Obligatoire_Unitaire sur CODE puis RAISON_SOCIALE.
 * Un champ vide ou fait d'espaces (SansEspace) manque. Rend les noms des champs manquants, dans l'ordre.
 */
export function champsObligatoiresManquantsCourtier(fiche: { CODE: string; RAISON_SOCIALE: string }): string[] {
  const manquants: string[] = [];
  if (fiche.CODE.trim() === '') manquants.push('CODE');
  if (fiche.RAISON_SOCIALE.trim() === '') manquants.push('RAISON_SOCIALE');
  return manquants;
}
