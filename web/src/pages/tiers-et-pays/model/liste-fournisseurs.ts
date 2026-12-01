/*
 * Liste des fournisseurs (Liste des fournisseurs) et fiche fournisseur (Fiche fournisseur) : mêmes modèles WinDev que PAYS
 * (docs/origine/table_fournisseurs.md, docs/origine/fiche_fournisseurs.md). Les fonctions génériques viennent de liste-pays.ts.
 */
import type { Fournisseurs } from '../../../entities/fournisseurs';

export type ModeFournisseur = 'Création' | 'Modif' | 'Visu';

/**
 * Message de décision L7 (DECISIONS.md) pour Controle_Fiche_Local (Fiche fournisseur) : CODE_FOURNISSEUR et RAISON_SOCIALE obligatoires.
 */
export const MESSAGE_CHAMPS_OBLIGATOIRES_FOURNISSEUR = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Identifiant d'une ligne de FOURNISSEURS, s'il est connu. */
export function idFournisseur(ligne: Fournisseurs): number | undefined {
  return ligne.IDFOURNISSEURS === undefined || ligne.IDFOURNISSEURS === null ? undefined : Number(ligne.IDFOURNISSEURS);
}

/**
 * Ordre d'affichage : par identifiant croissant. Déduction : l'ordre de la requête d'origine n'est pas dans les
 * documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierFournisseurs(lignes: readonly Fournisseurs[]): Fournisseurs[] {
  return [...lignes].sort((a, b) => (idFournisseur(a) ?? 0) - (idFournisseur(b) ?? 0));
}

/** Identifiants choisis, dans l'ordre de la table : ce sont les fiches que la fiche parcourt. */
export function fournisseursChoisisDansLOrdre(lignes: readonly Fournisseurs[], selection: readonly number[]): number[] {
  const choisis = new Set(selection);
  return lignes.map(idFournisseur).filter((id): id is number => id !== undefined && choisis.has(id));
}

/**
 * Controle_Fiche_Local (Fiche fournisseur) : Controle_Champ_Obligatoire_Unitaire sur CODE_FOURNISSEUR puis RAISON_SOCIALE.
 * Un champ vide ou fait d'espaces (SansEspace) manque. Rend les noms des champs manquants, dans l'ordre.
 */
export function champsObligatoiresManquantsFournisseur(fiche: { CODE_FOURNISSEUR: string; RAISON_SOCIALE: string }): string[] {
  const manquants: string[] = [];
  if (fiche.CODE_FOURNISSEUR.trim() === '') manquants.push('CODE_FOURNISSEUR');
  if (fiche.RAISON_SOCIALE.trim() === '') manquants.push('RAISON_SOCIALE');
  return manquants;
}
