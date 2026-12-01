/*
 * Liste des textes courriers (Listes des textes courriers, modèle Modele_Table_Mere) et fiche texte courrier
 * (Fiche texte courrier, modèle Modele_Fiche_Mere) : ordre, contrôle de saisie et somme
 * (docs/origine/table_texte_courrier.md, docs/origine/fiche_texte_courrier.md). Les messages et la sélection
 * communs aux listes du lot sont dans ./liste-envois-courriels ; le parcours borné dans ./liste-liens-internet.
 */
import type { TexteCourrier } from '../../../entities/texte-courrier';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeTexte = 'Création' | 'Modif' | 'Visu';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-3.md), sans le titre du module (::sModule). */
export const CHAMPS_OBLIGATOIRES_TEXTE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Identifiant d'une ligne de TEXTE_COURRIER, s'il est connu. */
export function idTexte(ligne: TexteCourrier): number | undefined {
  return ligne.IDTEXTE_COURRIER === undefined || ligne.IDTEXTE_COURRIER === null ? undefined : Number(ligne.IDTEXTE_COURRIER);
}

/**
 * Ordre d'affichage : par identifiant croissant (première colonne). Déduction : l'ordre de la requête d'origine
 * n'est pas dans les documents.
 */
export function trierTextes(lignes: readonly TexteCourrier[]): TexteCourrier[] {
  return [...lignes].sort((a, b) => (idTexte(a) ?? 0) - (idTexte(b) ?? 0));
}

/**
 * Règle d'origine (Fiche texte courrier.Controle_Fiche_Local, fiche_texte_courrier.md l. 743-746) : « * Code : » et
 * « * Libellé : » sont obligatoires (vide = manquant) ; le texte est facultatif.
 */
export function champsTexteManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de textes (colonne « Somme » du pied de table). */
export function libelleNombreTextes(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} texte${nombre > 1 ? 's' : ''}`;
}
