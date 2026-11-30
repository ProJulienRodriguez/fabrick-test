/*
 * Liste des types de droits (Liste des types de droits, modèle Modele_Table_Mere) et fiche type de droit
 * (Liste des types de droits, modèle Modele_Fiche_Mere) : sélection des lignes, parcours des fiches sélectionnées et messages
 * d'origine (docs/origine/table_types_droits.md, docs/origine/fiche_types_droits.md).
 */
import type { TypesDroits } from '../../../entities/types-droits';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeTypeDroit = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche (l. 52) et de Supprimer (l. 40), mot pour mot. */
export const AUCUNE_LIGNE_TYPE_DROIT = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION_TYPE_DROIT = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_TYPE_DROIT = 'Supprimer';

/** Message d'origine de Supprimer (Info) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_TYPE_DROIT = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-3.md, l. 20), sans le titre du module (::sModule). */
export const CHAMPS_OBLIGATOIRES_TYPE_DROIT = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_TYPES_DROITS_NOMBREUX = 1000;

/**
 * Règle d'origine : [NOM-R22] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ».
 * Règle d'origine : [NOM-R24] Supprimer : TableSelectOccurrence = 0 → même message.
 */
export function aucunTypeDroitChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [NOM-R23] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationTypesDroits(nombre: number): boolean {
  return nombre >= SEUIL_TYPES_DROITS_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche (l. 62), pour `nombre` fiches sélectionnées. */
export function questionTypesDroitsNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de TYPES_DROITS, s'il est connu. */
export function idTypeDroit(ligne: TypesDroits): number | undefined {
  return ligne.IDTYPES_DROITS === undefined || ligne.IDTYPES_DROITS === null ? undefined : Number(ligne.IDTYPES_DROITS);
}

/**
 * Ordre d'affichage : par identifiant croissant (première colonne). Déduction : l'ordre de Req_Table_TYPES_DROITS
 * n'est pas dans les documents.
 */
export function trierTypesDroits(lignes: readonly TypesDroits[]): TypesDroits[] {
  return [...lignes].sort((a, b) => (idTypeDroit(a) ?? 0) - (idTypeDroit(b) ?? 0));
}

/** Clic : la seule ligne cliquée ; Ctrl+clic : la ligne est ajoutée au choix ou retirée. */
export function basculerTypeDroit(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function typesDroitsChoisisDansLOrdre(lignes: readonly TypesDroits[], selection: readonly number[]): number[] {
  return lignes.map(idTypeDroit).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangTypeDroit(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Liste des types de droits.Controle_Fiche_Local, l. 16 et 17) : « * Code : » et « * Libellé : » sont
 * obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire : vide = manquant).
 */
export function champsTypeDroitManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de types de droits (colonne « Somme » du pied de table). */
export function libelleNombreTypesDroits(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} type${nombre > 1 ? 's' : ''} de droit`;
}
