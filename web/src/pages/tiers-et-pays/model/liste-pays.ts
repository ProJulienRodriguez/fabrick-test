/*
 * Liste des pays (PAYS : liste et fiche) et fiche pays (Fiche PAYS) : sélection des lignes, parcours des fiches sélectionnées et
 * messages d'origine (docs/origine/table_pays.md, docs/origine/fiche_pays.md).
 */
import type { Pays } from '../../../entities/pays';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModePays = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer, mot pour mot. */
export const AUCUNE_LIGNE_PAYS = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer et son verbe de confirmation. */
export const QUESTION_SUPPRESSION_PAYS = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_PAYS = 'Supprimer';

/** Message d'origine de Supprimer quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_PAYS = 'La suppression a été refusé.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_PAYS_NOMBREUX = 1000;

/** Nombre de lignes affichées par page de la liste. */
export const PAYS_PAR_PAGE = 50;

/**
 * Règle d'origine : [TIE-R12] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer : [TIE-R14].
 */
export function aucunPaysChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [TIE-R13] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationPays(nombre: number): boolean {
  return nombre >= SEUIL_PAYS_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionPaysNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de PAYS, s'il est connu. */
export function idPays(ligne: Pays): number | undefined {
  return ligne.IDPAYS === undefined || ligne.IDPAYS === null ? undefined : Number(ligne.IDPAYS);
}

/**
 * Ordre d'affichage : par identifiant croissant. Déduction : l'ordre de la requête d'origine n'est pas dans les
 * documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierPays(lignes: readonly Pays[]): Pays[] {
  return [...lignes].sort((a, b) => (idPays(a) ?? 0) - (idPays(b) ?? 0));
}

/** Table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic ajoute ou retire la ligne. */
export function basculerPays(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table : ce sont les fiches que la fiche parcourt. */
export function paysChoisisDansLOrdre(lignes: readonly Pays[], selection: readonly number[]): number[] {
  const choisis = new Set(selection);
  return lignes.map(idPays).filter((id): id is number => id !== undefined && choisis.has(id));
}

/** Page de la liste : rang borné et lignes de cette page. */
export function pageDePays<T>(lignes: readonly T[], page: number, parPage: number = PAYS_PAR_PAGE): { page: number; nombrePages: number; lignes: T[] } {
  const nombrePages = Math.max(1, Math.ceil(lignes.length / parPage));
  const bornee = Math.min(Math.max(page, 0), nombrePages - 1);
  return { page: bornee, nombrePages, lignes: lignes.slice(bornee * parPage, (bornee + 1) * parPage) };
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangPays(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/** Libellé du nombre de pays (colonne « Somme »). */
export function libelleNombrePays(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} pays`;
}
