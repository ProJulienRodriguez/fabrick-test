/*
 * Liste des familles produits douanes (Liste des familles produits douanes, modèle Modele_Table_Mere) et fiche famille
 * de produit douane (Fiche famille de produit douane, modèle Modele_Fiche_Mere) : sélection des lignes, parcours des
 * fiches sélectionnées et messages d'origine (docs/origine/table_familles_produits_douanes.md,
 * docs/origine/fiche_familles_produits_douanes.md).
 */
import type { FamillesProduitsDouanes } from '../../../entities/familles-produits-douanes';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeFamilleDouane = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche (l. 52) et de Supprimer (l. 40), mot pour mot. */
export const AUCUNE_LIGNE_FAMILLE_DOUANE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION_FAMILLE_DOUANE = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_FAMILLE_DOUANE = 'Supprimer';

/** Message d'origine de Supprimer (Info) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_FAMILLE_DOUANE = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-3.md, l. 20), sans le titre du module (::sModule). */
export const CHAMPS_OBLIGATOIRES_FAMILLE_DOUANE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_FAMILLES_DOUANE_NOMBREUSES = 1000;

/**
 * Règle d'origine : [NOM-R12] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ».
 * Règle d'origine : [NOM-R14] Supprimer : TableSelectOccurrence = 0 → même message.
 */
export function aucuneFamilleDouaneChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [NOM-R13] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationFamillesDouane(nombre: number): boolean {
  return nombre >= SEUIL_FAMILLES_DOUANE_NOMBREUSES;
}

/** Question d'origine d'Ouvre_Fiche (l. 62), pour `nombre` fiches sélectionnées. */
export function questionFamillesDouaneNombreuses(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de FAMILLES_PRODUITS_DOUANES, s'il est connu. */
export function idFamilleDouane(ligne: FamillesProduitsDouanes): number | undefined {
  return ligne.IDFAMILLES_PRODUITS_DOUANES === undefined || ligne.IDFAMILLES_PRODUITS_DOUANES === null
    ? undefined
    : Number(ligne.IDFAMILLES_PRODUITS_DOUANES);
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * Req_Table_FAMILLES_PRODUITS_DOUANES n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierFamillesDouane(lignes: readonly FamillesProduitsDouanes[]): FamillesProduitsDouanes[] {
  return [...lignes].sort((a, b) => (idFamilleDouane(a) ?? 0) - (idFamilleDouane(b) ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic ajoute la ligne
 * au choix ou l'en retire.
 */
export function basculerFamilleDouane(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function famillesDouaneChoisiesDansLOrdre(lignes: readonly FamillesProduitsDouanes[], selection: readonly number[]): number[] {
  return lignes.map(idFamilleDouane).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangFamilleDouane(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche famille de produit douane.Controle_Fiche_Local, l. 16 et 17) : « * Code : » et
 * « * Libellé : » sont obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire : vide = manquant).
 */
export function champsFamilleDouaneManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de familles (colonne « Somme » du pied de table). */
export function libelleNombreFamillesDouane(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} famille${nombre > 1 ? 's' : ''}`;
}
