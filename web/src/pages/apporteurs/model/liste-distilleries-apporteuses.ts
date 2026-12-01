/*
 * Liste des distilleries apporteuses (Liste des distilleries apporteuses, modèle Modele_Table_Mere) et Fiche distillerie
 * apporteuse (Fiche distillerie apporteuse, modèle Modele_Fiche_Mere) : sélection des lignes, parcours des fiches
 * sélectionnées et messages d'origine (docs/origine/table_distillerie_apporteuse.md,
 * docs/origine/fiche_distillerie_apporteuse.md).
 */
import type { DistillerieApporteuse } from '../../../entities/distillerie-apporteuse';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeDistillerie = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche (l. 52) et de Supprimer (l. 40), mot pour mot. */
export const AUCUNE_LIGNE_DISTILLERIE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION_DISTILLERIE = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_DISTILLERIE = 'Supprimer';

/** Message d'origine de Supprimer (Info, l. 597) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_DISTILLERIE = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-6.md, l. 20), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_DISTILLERIE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche (l. 62) à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_DISTILLERIES_NOMBREUSES = 1000;

/**
 * Règle d'origine : [APP2-R28] Ouvre_Fiche (l. 52), en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer (l. 40) : [APP2-R30].
 */
export function aucuneDistillerieChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [APP2-R29] Ouvre_Fiche (l. 62), en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne
 * incluse) → question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationDistilleries(nombre: number): boolean {
  return nombre >= SEUIL_DISTILLERIES_NOMBREUSES;
}

/** Question d'origine d'Ouvre_Fiche (l. 62), pour `nombre` fiches sélectionnées. */
export function questionDistilleriesNombreuses(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de DISTILLERIE_APPORTEUSE, s'il est connu. */
export function idDistillerie(ligne: DistillerieApporteuse): number | undefined {
  return ligne.IDDISTILLERIE_APPORTEUSE === undefined || ligne.IDDISTILLERIE_APPORTEUSE === null
    ? undefined
    : Number(ligne.IDDISTILLERIE_APPORTEUSE);
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * Req_Table_DISTILLERIE_APPORTEUSE n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierDistilleries(lignes: readonly DistillerieApporteuse[]): DistillerieApporteuse[] {
  return [...lignes].sort((a, b) => (idDistillerie(a) ?? 0) - (idDistillerie(b) ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic ajoute la ligne
 * au choix ou l'en retire.
 */
export function basculerDistillerie(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/**
 * Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n) : ce sont les fiches
 * que la fiche parcourt.
 */
export function distilleriesChoisiesDansLOrdre(lignes: readonly DistillerieApporteuse[], selection: readonly number[]): number[] {
  return lignes.map(idDistillerie).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangDistillerie(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche distillerie apporteuse.Controle_Fiche_Local, l. 16 et 17) : « * Code : » et « * Libellé : »
 * sont obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire, rubriques texte : vide = manquant).
 */
export function champsDistillerieManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de distilleries (colonne « Somme » du pied de table). */
export function libelleNombreDistilleries(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} distillerie${nombre > 1 ? 's' : ''}`;
}
