/*
 * Liste des familles de produits de paiement et Fiche famille produit de paiement : sélection des lignes, parcours des
 * fiches sélectionnées et messages d'origine (docs/origine/table_familles_produits_paiement.md,
 * fiche_familles_produits_paiement.md).
 */
import type { FamillesProduitsPaiement } from '../../../entities/familles-produits-paiement';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeFamilleProduitPaiement = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer, mot pour mot. */
export const AUCUNE_LIGNE_FAMILLE_PRODUIT_PAIEMENT = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » et son verbe de confirmation. */
export const QUESTION_SUPPRESSION_FAMILLE_PRODUIT_PAIEMENT = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_FAMILLE_PRODUIT_PAIEMENT = 'Supprimer';

/** Message d'origine de Supprimer quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_FAMILLE_PRODUIT_PAIEMENT = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire, sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_FAMILLE_PRODUIT_PAIEMENT = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_FAMILLES_PRODUIT_PAIEMENT_NOMBREUSES = 1000;

/**
 * Règle d'origine : [PRO-R28] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer : [PRO-R30].
 */
export function aucuneFamilleProduitPaiementChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [PRO-R29] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationFamillesProduitPaiement(nombre: number): boolean {
  return nombre >= SEUIL_FAMILLES_PRODUIT_PAIEMENT_NOMBREUSES;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionFamillesProduitPaiementNombreuses(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de FAMILLES_PRODUITS_PAIEMENT, s'il est connu. */
export function idFamilleProduitPaiement(ligne: FamillesProduitsPaiement): number | undefined {
  return ligne.IDFAMILLES_PRODUITS_PAIEMENT === undefined || ligne.IDFAMILLES_PRODUITS_PAIEMENT === null
    ? undefined
    : Number(ligne.IDFAMILLES_PRODUITS_PAIEMENT);
}

/** Ordre d'affichage : par identifiant croissant (déduction : l'ordre de la requête d'origine n'est pas documenté). */
export function trierFamillesProduitPaiement(lignes: readonly FamillesProduitsPaiement[]): FamillesProduitsPaiement[] {
  return [...lignes].sort((a, b) => (idFamilleProduitPaiement(a) ?? 0) - (idFamilleProduitPaiement(b) ?? 0));
}

/** Sélection d'une table multisélection : un clic choisit la seule ligne ; Ctrl+clic ajoute ou retire la ligne. */
export function basculerFamilleProduitPaiement(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (ce sont les fiches que la fiche parcourt). */
export function famillesProduitPaiementChoisiesDansLOrdre(lignes: readonly FamillesProduitsPaiement[], selection: Iterable<number>): number[] {
  const choisies = new Set<number>(selection);
  return lignes.map(idFamilleProduitPaiement).filter((id): id is number => id !== undefined && choisies.has(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangFamilleProduitPaiement(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche famille produit de paiement.Controle_Fiche_Local) : « * Code » et « * Libellé » sont
 * obligatoires (vide = manquant). Cette règle n'a pas d'identifiant à l'origine.
 */
export function champsFamilleProduitPaiementManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de familles (colonne « Somme » du pied de table). */
export function libelleNombreFamillesProduitPaiement(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} famille${nombre > 1 ? 's' : ''}`;
}
