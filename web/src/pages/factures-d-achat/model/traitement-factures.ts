/*
 * Comportement de la page « Traitement factures d'achat » sans interface (docs/origine/fenachat_traitement_facture.md) :
 * sélection des lignes de la table multisélection, bannettes posées d'office, page de la liste.
 */
import type { BannetteAchat } from './factures-achat';

/** Une liste issue d'une source de données s'affiche par pages de 50 lignes au plus. */
export const LIGNES_PAR_PAGE = 50;

/** Lignes de la page `page` (à partir de 0). */
export function pageDeLignes<T>(lignes: readonly T[], page: number, taille = LIGNES_PAR_PAGE): T[] {
  return lignes.slice(page * taille, (page + 1) * taille);
}

/** Dernière page possible (à partir de 0) pour `total` lignes. */
export function dernierePage(total: number, taille = LIGNES_PAR_PAGE): number {
  return Math.max(0, Math.ceil(total / taille) - 1);
}

/** Charge_Liste_Bannette (l. 164) : les bannettes de type 2 sont posées d'office dans « Bannettes à traiter ». */
export function bannettesATraiterParDefaut(bannettes: readonly BannetteAchat[]): string[] {
  return bannettes.filter((bannette) => bannette.aTraiter).map((bannette) => bannette.uuid);
}

/** Noms des bannettes choisies, séparés par une virgule (saisie « Bannettes à traiter »). */
export function nomsBannettes(bannettes: readonly BannetteAchat[], choisies: readonly string[]): string {
  return bannettes
    .filter((bannette) => choisies.includes(bannette.uuid))
    .map((bannette) => bannette.nom)
    .join(', ');
}

/** Rangs (dans la liste des bannettes) des bannettes choisies, pour le dialogue de sélection. */
export function rangsBannettes(bannettes: readonly BannetteAchat[], choisies: readonly string[]): number[] {
  return bannettes.flatMap((bannette, rang) => (choisies.includes(bannette.uuid) ? [rang] : []));
}

/** Identifiants des bannettes aux rangs choisis dans le dialogue. */
export function uuidsBannettes(bannettes: readonly BannetteAchat[], rangs: readonly number[]): string[] {
  return bannettes.filter((_, rang) => rangs.includes(rang)).map((bannette) => bannette.uuid);
}

/** Case d'une ligne : ajoutée ou retirée de la sélection (table d'origine en multisélection). */
export function basculerSelection(selection: readonly string[], uuid: string): string[] {
  return selection.includes(uuid) ? selection.filter((u) => u !== uuid) : [...selection, uuid];
}

/**
 * Sélection d'une ligne (l. 610-612) : « SI TableSelect <> nPos ALORS TableSelectPlus » : la ligne cliquée est
 * ajoutée à la sélection si elle n'y est pas, jamais retirée.
 */
export function selectionnerLigne(selection: readonly string[], uuid: string): string[] {
  return selection.includes(uuid) ? [...selection] : [...selection, uuid];
}

/** Fin d'initialisation (l. 54-56) : la première ligne de la liste est sélectionnée, s'il y en a une. */
export function selectionInitiale(uuids: readonly string[]): string[] {
  return uuids.length > 0 ? [uuids[0]] : [];
}
