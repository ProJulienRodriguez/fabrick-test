/*
 * Liste des familles d'apport (Liste des familles d'apport) et Fiche Famille d'apport (Fiche Famille d'apport) : sélection des
 * lignes, parcours des fiches sélectionnées et messages d'origine (docs/origine/table_apport_famille.md).
 */
import type { ApportFamille } from '../../../entities/apport-famille';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeFamille = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer, mot pour mot. */
export const AUCUNE_LIGNE_FAMILLE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » et son verbe de confirmation. */
export const QUESTION_SUPPRESSION_FAMILLE = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_FAMILLE = 'Supprimer';

/** Message d'origine de Supprimer quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_FAMILLE = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire, sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_FAMILLE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_FAMILLES_NOMBREUSES = 1000;

/**
 * Règle d'origine : [PRO-R18] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer : [PRO-R20].
 */
export function aucuneFamilleChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [PRO-R19] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationFamilles(nombre: number): boolean {
  return nombre >= SEUIL_FAMILLES_NOMBREUSES;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionFamillesNombreuses(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de APPORT_FAMILLE, s'il est connu. */
export function idFamille(ligne: ApportFamille): number | undefined {
  return ligne.IDAPPORT_FAMILLE === undefined || ligne.IDAPPORT_FAMILLE === null ? undefined : Number(ligne.IDAPPORT_FAMILLE);
}

/** Ordre d'affichage : par identifiant croissant (déduction : l'ordre de la requête d'origine n'est pas documenté). */
export function trierFamilles(lignes: readonly ApportFamille[]): ApportFamille[] {
  return [...lignes].sort((a, b) => (idFamille(a) ?? 0) - (idFamille(b) ?? 0));
}

/** Sélection d'une table multisélection : un clic choisit la seule ligne ; Ctrl+clic ajoute ou retire la ligne. */
export function basculerFamille(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/**
 * Identifiants choisis, dans l'ordre de la table (ce sont les fiches que la fiche parcourt). Recherche par ensemble :
 * avec Ctrl+A sur plus de 1 000 lignes, une recherche dans le tableau coûterait un million de comparaisons.
 */
export function famillesChoisiesDansLOrdre(lignes: readonly ApportFamille[], selection: Iterable<number>): number[] {
  const choisies = new Set<number>(selection);
  return lignes.map(idFamille).filter((id): id is number => id !== undefined && choisies.has(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangFamille(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche Famille d'apport.Controle_Fiche_Local, l. 16 et 17) : « *Code » et « *Libellé » sont
 * obligatoires (vide = manquant). Cette règle n'a pas d'identifiant à l'origine.
 */
export function champsFamilleManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de familles (colonne « Somme » du pied de table). */
export function libelleNombreFamilles(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} famille${nombre > 1 ? 's' : ''}`;
}
