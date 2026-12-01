/*
 * Liste des types d'apporteurs (Liste des types d'apporteurs, modèle Modele_Table_Mere) et fiche type d'apporteur
 * (fiche type d'apporteur, modèle Modele_Fiche_Mere) : sélection des lignes, parcours des fiches sélectionnées et
 * messages d'origine (docs/origine/table_type_apporteur.md, docs/origine/fiche_type_apporteur.md).
 */
import type { TypeApporteur } from '../../../entities/type-apporteur';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeTypeApporteur = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer (Liste des types d'apporteurs), mot pour mot. */
export const AUCUNE_LIGNE_TYPE_APPORTEUR = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage, l. 561) et son verbe de confirmation (l. 562). */
export const QUESTION_SUPPRESSION_TYPE_APPORTEUR = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_TYPE_APPORTEUR = 'Supprimer';

/** Message d'origine de Supprimer (Info, l. 601) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_TYPE_APPORTEUR = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-6.md, l. 20), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_TYPE_APPORTEUR = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_TYPES_APPORTEUR_NOMBREUX = 1000;

/**
 * Règle d'origine : [APP2-R33] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer : [APP2-R35].
 */
export function aucunTypeApporteurChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [APP2-R34] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationTypesApporteur(nombre: number): boolean {
  return nombre >= SEUIL_TYPES_APPORTEUR_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionTypesApporteurNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de TYPE_APPORTEUR, s'il est connu. */
export function idTypeApporteur(ligne: TypeApporteur): number | undefined {
  return ligne.IDTYPE_APPORTEUR === undefined || ligne.IDTYPE_APPORTEUR === null ? undefined : Number(ligne.IDTYPE_APPORTEUR);
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * Req_Table_TYPE_APPORTEUR n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierTypesApporteur(lignes: readonly TypeApporteur[]): TypeApporteur[] {
  return [...lignes].sort((a, b) => (idTypeApporteur(a) ?? 0) - (idTypeApporteur(b) ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic ajoute la ligne
 * au choix ou l'en retire.
 */
export function basculerTypeApporteur(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function typesApporteurChoisisDansLOrdre(lignes: readonly TypeApporteur[], selection: readonly number[]): number[] {
  return lignes.map(idTypeApporteur).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangTypeApporteur(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (fiche type d'apporteur.Controle_Fiche_Local, l. 16 à 18) : « * Code : », « * Libellé : » et
 * « * Type de traitement : » sont obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire : vide = manquant).
 */
export function champsTypeApporteurManquants(code: string, libelle: string, typeTraitement: string): boolean {
  return code.trim() === '' || libelle.trim() === '' || typeTraitement.trim() === '';
}

/** Libellé du nombre de types d'apporteurs (colonne « Somme » du pied de table). */
export function libelleNombreTypesApporteur(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} type${nombre > 1 ? 's' : ''} d'apporteur`;
}
