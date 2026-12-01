/*
 * Liste des secteurs (Liste des secteurs, modèle Modele_Table_Mere) et Fiche secteur (Fiche secteur, modèle
 * Modele_Fiche_Mere) : sélection des lignes, parcours des fiches sélectionnées et messages d'origine
 * (docs/origine/table_secteur.md, docs/origine/fiche_secteur.md).
 */
import type { Secteur } from '../../../entities/secteur';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeSecteur = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche (l. 52) et de Supprimer (l. 40), mot pour mot. */
export const AUCUNE_LIGNE_SECTEUR = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage, l. 556) et son verbe de confirmation (l. 557). */
export const QUESTION_SUPPRESSION_SECTEUR = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_SECTEUR = 'Supprimer';

/** Message d'origine de Supprimer (Info, l. 596) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_SECTEUR = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-6.md, l. 20), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_SECTEUR = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche (l. 62) à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_SECTEURS_NOMBREUX = 1000;

/**
 * Règle d'origine : [APP2-R18] Ouvre_Fiche (l. 52), en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer (l. 40) : [APP2-R20].
 */
export function aucunSecteurChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [APP2-R19] Ouvre_Fiche (l. 62), en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne
 * incluse) → question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationSecteurs(nombre: number): boolean {
  return nombre >= SEUIL_SECTEURS_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche (l. 62), pour `nombre` fiches sélectionnées. */
export function questionSecteursNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de SECTEUR, s'il est connu. */
export function idSecteur(ligne: Secteur): number | undefined {
  return ligne.IDSECTEUR === undefined || ligne.IDSECTEUR === null ? undefined : Number(ligne.IDSECTEUR);
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * Req_Table_SECTEUR n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierSecteurs(lignes: readonly Secteur[]): Secteur[] {
  return [...lignes].sort((a, b) => (idSecteur(a) ?? 0) - (idSecteur(b) ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic ajoute la ligne
 * au choix ou l'en retire.
 */
export function basculerSecteur(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/**
 * Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n) : ce sont les fiches
 * que la fiche parcourt.
 */
export function secteursChoisisDansLOrdre(lignes: readonly Secteur[], selection: readonly number[]): number[] {
  return lignes.map(idSecteur).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangSecteur(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche secteur.Controle_Fiche_Local, l. 16 et 17) : « * Code : » et « *Libellé : » sont
 * obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire, rubriques texte : vide = manquant).
 */
export function champsSecteurManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de secteurs (colonne « Somme » du pied de table). */
export function libelleNombreSecteurs(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} secteur${nombre > 1 ? 's' : ''}`;
}
