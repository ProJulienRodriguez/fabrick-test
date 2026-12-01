/*
 * Liste des campagnes (Liste des campagnes, modèle Modele_Table_Mere) et Fiche campagne (Fiche campagne,
 * modèle Modele_Fiche_Mere) : sélection des lignes, parcours des fiches sélectionnées et messages d'origine
 * (docs/origine/table_campagnes.md, docs/origine/fiche_campagnes.md).
 */

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeFiche = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche (l. 52) et de Supprimer (l. 40), mot pour mot. */
export const MESSAGE_AUCUNE_LIGNE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION = 'Supprimer';

/** Message d'origine (Controle_Champ_Obligatoire, l. 20) : aussi contrôlé par le serveur. */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche (l. 62) à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_SELECTION_LONGUE = 1000;

/**
 * Règle d'origine : [PAR-R10] Ouvre_Fiche (l. 62), en « Modif » et en « Visu » : SI nNombreLigne >= 1000
 * (borne incluse) → question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationSelectionLongue(nombre: number): boolean {
  return nombre >= SEUIL_SELECTION_LONGUE;
}

/** Question d'origine d'Ouvre_Fiche (l. 62), pour `nombre` fiches sélectionnées. */
export function questionSelectionLongue(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant (première colonne de la table). Déduction :
 * l'ordre de Req_Table_CAMPAGNES n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierParIdentifiant<L extends { IDCAMPAGNES?: number }>(lignes: readonly L[]): L[] {
  return [...lignes].sort((a, b) => Number(a.IDCAMPAGNES ?? 0) - Number(b.IDCAMPAGNES ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic sélectionne la seule ligne cliquée ; Ctrl+clic
 * ajoute la ligne à la sélection ou l'en retire. L'ordre de la sélection suit l'ordre des clics.
 */
export function basculerSelection(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/**
 * Identifiants sélectionnés, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n) :
 * ce sont les fiches que la fiche parcourt (tTabSelection).
 */
export function selectionDansLOrdre<L>(lignes: readonly L[], selection: readonly number[], id: (ligne: L) => number | undefined): number[] {
  return lignes.map(id).filter((valeur): valeur is number => valeur !== undefined && selection.includes(valeur));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangBorne(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Controle_Champ_Obligatoire_Unitaire, rubrique numérique (CAMPAGNES.CAMPAGNE) : manquante quand
 * `Val(saisie) = 0` (un texte non numérique vaut 0).
 */
export function campagneManquante(saisie: string): boolean {
  const valeur = Number(saisie.trim());
  return saisie.trim() === '' || Number.isNaN(valeur) || valeur === 0;
}
