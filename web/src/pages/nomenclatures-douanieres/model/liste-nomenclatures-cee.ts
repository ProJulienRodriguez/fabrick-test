/*
 * Liste des nomenclatures CEE (Liste des nomenclatures CEE, modèle Modele_Table_Mere) et fiche nomenclature CEE
 * (Fiche nomenclature CEE, modèle Modele_Fiche_Mere) : sélection des lignes, parcours des fiches sélectionnées et
 * messages d'origine (docs/origine/table_nomenclature_cee.md, docs/origine/fiche_nomenclature_cee.md).
 */
import type { NomenclatureCee } from '../../../entities/nomenclature-cee';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeNomenclatureCee = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer, mot pour mot. */
export const AUCUNE_LIGNE_NOMENCLATURE_CEE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION_NOMENCLATURE_CEE = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_NOMENCLATURE_CEE = 'Supprimer';

/** Message d'origine de Supprimer (Info) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_NOMENCLATURE_CEE = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-3.md, l. 20), sans le titre du module (::sModule). */
export const CHAMPS_OBLIGATOIRES_NOMENCLATURE_CEE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_NOMENCLATURES_CEE_NOMBREUSES = 1000;

/**
 * Règle d'origine : [NOM-R17] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ».
 * Règle d'origine : [NOM-R19] Supprimer : TableSelectOccurrence = 0 → même message.
 */
export function aucuneNomenclatureChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [NOM-R18] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationNomenclatures(nombre: number): boolean {
  return nombre >= SEUIL_NOMENCLATURES_CEE_NOMBREUSES;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionNomenclaturesNombreuses(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de NOMENCLATURE_CEE, s'il est connu. */
export function idNomenclatureCee(ligne: NomenclatureCee): number | undefined {
  return ligne.IDNOMENCLATURE_CEE === undefined || ligne.IDNOMENCLATURE_CEE === null ? undefined : Number(ligne.IDNOMENCLATURE_CEE);
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * la requête de la table n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierNomenclaturesCee(lignes: readonly NomenclatureCee[]): NomenclatureCee[] {
  return [...lignes].sort((a, b) => (idNomenclatureCee(a) ?? 0) - (idNomenclatureCee(b) ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic ajoute la ligne
 * au choix ou l'en retire.
 */
export function basculerNomenclatureCee(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function nomenclaturesChoisiesDansLOrdre(lignes: readonly NomenclatureCee[], selection: readonly number[]): number[] {
  return lignes.map(idNomenclatureCee).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangNomenclatureCee(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche nomenclature CEE.Controle_Fiche_Local, l. 744) : seul « * Code : » est obligatoire
 * (gclFiche:Controle_Champ_Obligatoire_Unitaire : vide = manquant).
 */
export function codeNomenclatureManquant(code: string): boolean {
  return code.trim() === '';
}

/** Libellé du nombre de nomenclatures (colonne « Somme » du pied de table). */
export function libelleNombreNomenclatures(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} nomenclature${nombre > 1 ? 's' : ''}`;
}
