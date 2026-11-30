/*
 * Liste des produits douanes (modèle Modele_Table_Mere) et fiche produit douane (modèle Modele_Fiche_Mere) : sélection
 * des lignes, parcours des fiches sélectionnées, contrôles de la fiche et messages d'origine
 * (docs/origine/table_produits_douanes.md, docs/origine/fiche_produits_douanes.md).
 */
import type { ProduitsDouanes } from '../../../entities/produits-douanes';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeProduitDouane = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer, mot pour mot. */
export const AUCUNE_LIGNE_PRODUIT_DOUANE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION_PRODUIT_DOUANE = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_PRODUIT_DOUANE = 'Supprimer';

/** Message d'origine de Supprimer (Info) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_PRODUIT_DOUANE = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-3.md, l. 20), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_PRODUIT_DOUANE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Messages d'origine de Controle_Fiche_Local (Fiche Produit douane, l. 175 et 181). */
export const MATIERE_PREMIERE_SANS_TYPE_DROIT = "Un produit 'matière première' ne doit pas avoir de type de droit.";
export const ALCOOL_AVEC_TYPE_DROIT = "Un produit 'alcool' doit avoir un type de droit.";

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_PRODUITS_DOUANE_NOMBREUX = 1000;

/**
 * Valeur littérale de `ID_CATEGORIE_PRODUIT` pour « matière première » dans Controle_Fiche_Local (l. 172).
 * À reprendre : la constante nCategorieProduit_Matiere_Premiere n'a pas de valeur dans les hypothèses du lot L2.
 */
export const CATEGORIE_MATIERE_PREMIERE = 1;

/** Valeur de `ID_CATEGORIE_PRODUIT` pour laquelle « Degré d'alcool » est visible (MAJ_CHAMPS). */
export const CATEGORIE_DEGRE_VISIBLE = 3;

/**
 * Règle d'origine : [NOM-R27] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ».
 * Règle d'origine : [NOM-R29] Supprimer : TableSelectOccurrence = 0 → même message.
 */
export function aucunProduitDouaneChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [NOM-R28] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationProduitsDouane(nombre: number): boolean {
  return nombre >= SEUIL_PRODUITS_DOUANE_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionProduitsDouaneNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de PRODUITS_DOUANES, s'il est connu. */
export function idProduitDouane(ligne: ProduitsDouanes): number | undefined {
  return ligne.IDPRODUITS_DOUANES === undefined || ligne.IDPRODUITS_DOUANES === null ? undefined : Number(ligne.IDPRODUITS_DOUANES);
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant. Déduction : l'ordre de la requête d'origine n'est pas
 * dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierProduitsDouane(lignes: readonly ProduitsDouanes[]): ProduitsDouanes[] {
  return [...lignes].sort((a, b) => (idProduitDouane(a) ?? 0) - (idProduitDouane(b) ?? 0));
}

/** Sélection d'une table multisélection WinDev : un clic choisit la ligne seule ; Ctrl+clic l'ajoute ou la retire. */
export function basculerProduitDouane(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table. */
export function produitsDouaneChoisisDansLOrdre(lignes: readonly ProduitsDouanes[], selection: readonly number[]): number[] {
  return lignes.map(idProduitDouane).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangProduitDouane(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche Produit douane.Controle_Fiche_Local, l. 16 à 18) : « * Code : », « * Libellé : » et
 * « * Catégorie : » sont obligatoires (vide = manquant).
 */
export function champsProduitDouaneManquants(code: string, libelle: string, categorie: string): boolean {
  return code.trim() === '' || libelle.trim() === '' || categorie.trim() === '';
}

/**
 * Règle d'origine (Controle_Fiche_Local, l. 23 et 29) : catégorie 1 (matière première) avec un type de droit →
 * refus ; autre catégorie sans type de droit (0) → refus. Rend le message d'origine, ou `null` si la saisie est
 * acceptée (nRetour = -2 dans le cas contraire).
 */
export function controleCategorieTypeDroit(categorie: number, typeDroit: number): string | null {
  if (categorie === CATEGORIE_MATIERE_PREMIERE) return typeDroit !== 0 ? MATIERE_PREMIERE_SANS_TYPE_DROIT : null;
  return typeDroit === 0 ? ALCOOL_AVEC_TYPE_DROIT : null;
}

/** Origine (MAJ_CHAMPS) : « Degré d'alcool » n'est visible que pour la catégorie 3. */
export function degreVisible(categorie: number): boolean {
  return categorie === CATEGORIE_DEGRE_VISIBLE;
}

/** Libellé du nombre de produits (colonne « Somme » du pied de table). */
export function libelleNombreProduitsDouane(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} produit${nombre > 1 ? 's' : ''}`;
}
