/*
 * Liste des familles produits (Liste des familles produits) et Fiche Famille de produit (Fiche Famille de produit) :
 * sélection des lignes, parcours des fiches sélectionnées et messages d'origine
 * (docs/origine/table_familles_produits.md, fiche_familles_produits.md).
 */
import type { FamillesProduits } from '../../../entities/familles-produits';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeFamilleProduit = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer, mot pour mot. */
export const AUCUNE_LIGNE_FAMILLE_PRODUIT = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » et son verbe de confirmation. */
export const QUESTION_SUPPRESSION_FAMILLE_PRODUIT = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_FAMILLE_PRODUIT = 'Supprimer';

/** Message d'origine de Supprimer quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_FAMILLE_PRODUIT = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire, sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_FAMILLE_PRODUIT = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_FAMILLES_PRODUIT_NOMBREUSES = 1000;

/**
 * Règle d'origine : [PRO-R33] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer : [PRO-R35].
 */
export function aucuneFamilleProduitChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [PRO-R34] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationFamillesProduit(nombre: number): boolean {
  return nombre >= SEUIL_FAMILLES_PRODUIT_NOMBREUSES;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionFamillesProduitNombreuses(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de FAMILLES_PRODUITS, s'il est connu. */
export function idFamilleProduit(ligne: FamillesProduits): number | undefined {
  return ligne.IDFAMILLES_PRODUITS === undefined || ligne.IDFAMILLES_PRODUITS === null ? undefined : Number(ligne.IDFAMILLES_PRODUITS);
}

/** Ordre d'affichage : par identifiant croissant (déduction : l'ordre de la requête d'origine n'est pas documenté). */
export function trierFamillesProduit(lignes: readonly FamillesProduits[]): FamillesProduits[] {
  return [...lignes].sort((a, b) => (idFamilleProduit(a) ?? 0) - (idFamilleProduit(b) ?? 0));
}

/** Sélection d'une table multisélection : un clic choisit la seule ligne ; Ctrl+clic ajoute ou retire la ligne. */
export function basculerFamilleProduit(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (ce sont les fiches que la fiche parcourt). */
export function famillesProduitChoisiesDansLOrdre(lignes: readonly FamillesProduits[], selection: Iterable<number>): number[] {
  const choisies = new Set<number>(selection);
  return lignes.map(idFamilleProduit).filter((id): id is number => id !== undefined && choisies.has(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangFamilleProduit(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche Famille de produit.Controle_Fiche_Local, l. 16 et 17) : « * Code » et « * Libellé » sont
 * obligatoires (vide = manquant). Cette règle n'a pas d'identifiant à l'origine.
 */
export function champsFamilleProduitManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de familles (colonne « Somme » du pied de table). */
export function libelleNombreFamillesProduit(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} famille${nombre > 1 ? 's' : ''}`;
}
