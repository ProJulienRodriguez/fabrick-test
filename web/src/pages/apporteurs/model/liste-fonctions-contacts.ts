/*
 * Liste des fonctions des contacts (Liste des fonctions des contacts, modèle Modele_Table_Mere) et Fiche fonction de contact
 * (Fiche fonction de contact, modèle Modele_Fiche_Mere) : sélection des lignes, parcours des fiches sélectionnées et
 * messages d'origine (docs/origine/table_contact_fonction.md, docs/origine/fiche_contact_fonction.md).
 */
import type { ContactFonction } from '../../../entities/contact-fonction';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeFonction = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche (l. 52) et de Supprimer (l. 40), mot pour mot. */
export const AUCUNE_LIGNE_FONCTION = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION_FONCTION = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_FONCTION = 'Supprimer';

/** Message d'origine de Supprimer (Info, l. 597) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_FONCTION = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-6.md, l. 20), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_FONCTION = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche (l. 62) à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_FONCTIONS_NOMBREUSES = 1000;

/**
 * Règle d'origine : [APP2-R62] Ouvre_Fiche (l. 52), en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer (l. 40) : [APP2-R64].
 */
export function aucuneFonctionChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [APP2-R63] Ouvre_Fiche (l. 62), en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne
 * incluse) → question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationFonctions(nombre: number): boolean {
  return nombre >= SEUIL_FONCTIONS_NOMBREUSES;
}

/** Question d'origine d'Ouvre_Fiche (l. 62), pour `nombre` fiches sélectionnées. */
export function questionFonctionsNombreuses(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de CONTACT_FONCTION, s'il est connu. */
export function idFonction(ligne: ContactFonction): number | undefined {
  return ligne.IDCONTACT_FONCTION === undefined || ligne.IDCONTACT_FONCTION === null ? undefined : Number(ligne.IDCONTACT_FONCTION);
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * Req_Table_CONTACT_FONTION n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierFonctions(lignes: readonly ContactFonction[]): ContactFonction[] {
  return [...lignes].sort((a, b) => (idFonction(a) ?? 0) - (idFonction(b) ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic ajoute la ligne
 * au choix ou l'en retire.
 */
export function basculerFonction(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/**
 * Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n) : ce sont les fiches
 * que la fiche parcourt.
 */
export function fonctionsChoisiesDansLOrdre(lignes: readonly ContactFonction[], selection: readonly number[]): number[] {
  return lignes.map(idFonction).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangFonction(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Controle_Fiche_Local, l. 16 et 17) : « * Code : » et « * Libellé : » sont obligatoires
 * (gclFiche:Controle_Champ_Obligatoire_Unitaire, rubriques texte : vide = manquant).
 */
export function champsFonctionManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de fonctions (colonne « Somme » du pied de table). */
export function libelleNombreFonctions(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} fonction${nombre > 1 ? 's' : ''}`;
}
