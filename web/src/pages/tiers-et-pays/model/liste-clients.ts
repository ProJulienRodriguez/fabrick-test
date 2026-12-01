/*
 * Liste des clients (Liste des clients) et fiche client (Fiche client) : mêmes modèles WinDev que PAYS
 * (docs/origine/table_clients.md, docs/origine/fiche_clients.md). Les fonctions génériques viennent de liste-pays.ts.
 */
import type { Clients } from '../../../entities/clients';

export type ModeClient = 'Création' | 'Modif' | 'Visu';

/**
 * Message de décision L7 (DECISIONS.md) pour Controle_Fiche_Local (Fiche client) : CODE et RAISON_SOCIALE obligatoires.
 */
export const MESSAGE_CHAMPS_OBLIGATOIRES_CLIENT = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Identifiant d'une ligne de CLIENTS, s'il est connu. */
export function idClient(ligne: Clients): number | undefined {
  return ligne.IDCLIENTS === undefined || ligne.IDCLIENTS === null ? undefined : Number(ligne.IDCLIENTS);
}

/**
 * Ordre d'affichage : par identifiant croissant. Déduction : l'ordre de la requête d'origine n'est pas dans les
 * documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierClients(lignes: readonly Clients[]): Clients[] {
  return [...lignes].sort((a, b) => (idClient(a) ?? 0) - (idClient(b) ?? 0));
}

/** Identifiants choisis, dans l'ordre de la table : ce sont les fiches que la fiche parcourt. */
export function clientsChoisisDansLOrdre(lignes: readonly Clients[], selection: readonly number[]): number[] {
  const choisis = new Set(selection);
  return lignes.map(idClient).filter((id): id is number => id !== undefined && choisis.has(id));
}

/**
 * Controle_Fiche_Local (Fiche client) : Controle_Champ_Obligatoire_Unitaire sur CODE puis RAISON_SOCIALE.
 * Un champ vide ou fait d'espaces (SansEspace) manque. Rend les noms des champs manquants, dans l'ordre.
 */
export function champsObligatoiresManquantsClient(fiche: { CODE: string; RAISON_SOCIALE: string }): string[] {
  const manquants: string[] = [];
  if (fiche.CODE.trim() === '') manquants.push('CODE');
  if (fiche.RAISON_SOCIALE.trim() === '') manquants.push('RAISON_SOCIALE');
  return manquants;
}

/** RADAffiche_Local (Fiche client) : en création, PAYS = "FRA". */
export function valeursInitialesClient(): { PAYS: string } {
  return { PAYS: 'FRA' };
}
