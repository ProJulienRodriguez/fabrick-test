/*
 * Liste des transporteurs (Liste des transporteurs) et fiche transporteur (Fiche transporteur) : mêmes modèles WinDev
 * que PAYS (docs/origine/table_transporteurs.md, docs/origine/fiche_transporteurs.md). Les fonctions génériques
 * (sélection, seuil de 1 000 lignes, pagination, parcours) viennent de liste-pays.ts.
 */
import type { Transporteurs } from '../../../entities/transporteurs';

export type ModeTransporteur = 'Création' | 'Modif' | 'Visu';

/**
 * Message de décision L7 (DECISIONS.md) pour Controle_Fiche_Local (Fiche transporteur) : CODE et RAISON_SOCIALE obligatoires.
 */
export const MESSAGE_CHAMPS_OBLIGATOIRES_TRANSPORTEUR = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Identifiant d'une ligne de TRANSPORTEURS, s'il est connu. */
export function idTransporteur(ligne: Transporteurs): number | undefined {
  return ligne.IDTRANSPORTEURS === undefined || ligne.IDTRANSPORTEURS === null ? undefined : Number(ligne.IDTRANSPORTEURS);
}

/**
 * Ordre d'affichage : par identifiant croissant. Déduction : l'ordre de la requête d'origine (Req_Table_TRANSPORTEURS)
 * n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierTransporteurs(lignes: readonly Transporteurs[]): Transporteurs[] {
  return [...lignes].sort((a, b) => (idTransporteur(a) ?? 0) - (idTransporteur(b) ?? 0));
}

/** Identifiants choisis, dans l'ordre de la table : ce sont les fiches que la fiche parcourt. */
export function transporteursChoisisDansLOrdre(lignes: readonly Transporteurs[], selection: readonly number[]): number[] {
  const choisis = new Set(selection);
  return lignes.map(idTransporteur).filter((id): id is number => id !== undefined && choisis.has(id));
}

/**
 * Controle_Fiche_Local (Fiche transporteur) : Controle_Champ_Obligatoire_Unitaire sur CODE puis RAISON_SOCIALE.
 * Un champ vide ou fait d'espaces (SansEspace) manque. Rend les noms des champs manquants, dans l'ordre.
 */
export function champsObligatoiresManquantsTransporteur(fiche: { CODE: string; RAISON_SOCIALE: string }): string[] {
  const manquants: string[] = [];
  if (fiche.CODE.trim() === '') manquants.push('CODE');
  if (fiche.RAISON_SOCIALE.trim() === '') manquants.push('RAISON_SOCIALE');
  return manquants;
}

/** RADAffiche_Local (Fiche transporteur) : en création, PAYS = "FRA". */
export function valeursInitialesTransporteur(): { PAYS: string } {
  return { PAYS: 'FRA' };
}

/** Colonne interrupteur « Retenues transport » (FACTRS) : vrai pour true, 1 ou « true ». */
export function retenuesTransport(valeur: unknown): boolean {
  return valeur === true || valeur === 1 || valeur === '1' || valeur === 'true';
}
