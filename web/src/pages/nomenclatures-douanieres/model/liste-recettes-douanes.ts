/*
 * Liste des recettes douanes (modèle Modele_Table_Mere) et fiche recette douanière (modèle Modele_Fiche_Mere) :
 * sélection des lignes, parcours des fiches sélectionnées et messages d'origine
 * (docs/origine/table_viti_recettes_douanes.md, docs/origine/fiche_viti_recettes_douanes.md).
 */
import type { VitiRecettesDouanes } from '../../../entities/viti-recettes-douanes';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeRecetteDouane = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer, mot pour mot. */
export const AUCUNE_LIGNE_RECETTE_DOUANE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION_RECETTE_DOUANE = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_RECETTE_DOUANE = 'Supprimer';

/** Message d'origine de Supprimer (Info) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_RECETTE_DOUANE = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-3.md), sans le titre du module (::sModule). */
export const CHAMPS_OBLIGATOIRES_RECETTE_DOUANE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_RECETTES_DOUANES_NOMBREUSES = 1000;

/**
 * Règle d'origine : [NOM-R7] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ».
 * Règle d'origine : [NOM-R9] Supprimer : TableSelectOccurrence = 0 → même message.
 */
export function aucuneRecetteChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [NOM-R8] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationRecettes(nombre: number): boolean {
  return nombre >= SEUIL_RECETTES_DOUANES_NOMBREUSES;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionRecettesNombreuses(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de VITI_RECETTES_DOUANES, s'il est connu. */
export function idRecetteDouane(ligne: VitiRecettesDouanes): number | undefined {
  return ligne.IDVITI_RECETTES_DOUANES === undefined || ligne.IDVITI_RECETTES_DOUANES === null
    ? undefined
    : Number(ligne.IDVITI_RECETTES_DOUANES);
}

/**
 * Ordre d'affichage : par identifiant croissant (première colonne). Déduction : l'ordre de la requête d'origine
 * n'est pas dans les documents.
 */
export function trierRecettesDouanes(lignes: readonly VitiRecettesDouanes[]): VitiRecettesDouanes[] {
  return [...lignes].sort((a, b) => (idRecetteDouane(a) ?? 0) - (idRecetteDouane(b) ?? 0));
}

/** Clic : la seule ligne cliquée ; Ctrl+clic : la ligne est ajoutée au choix ou retirée. */
export function basculerRecette(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function recettesChoisiesDansLOrdre(lignes: readonly VitiRecettesDouanes[], selection: readonly number[]): number[] {
  const choisis = new Set(selection);
  return lignes.map(idRecetteDouane).filter((id): id is number => id !== undefined && choisis.has(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangRecette(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Controle_Fiche_Local, l. 16 et 17) : « * Code : » et « * Libellé : » sont obligatoires
 * (gclFiche:Controle_Champ_Obligatoire_Unitaire : vide = manquant).
 */
export function champsRecetteManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de recettes douanes (colonne « Somme » du pied de table). */
export function libelleNombreRecettes(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} recette${nombre > 1 ? 's' : ''} douane${nombre > 1 ? 's' : ''}`;
}
