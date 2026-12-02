/*
 * Liste des produits : sélection des lignes, pages de la liste, filtre actif / inactif, recherche et messages d'origine,
 * mot pour mot (docs/origine/table_produits.md : Ouvre_Fiche, Supprimer, Genere_Filtre, RAD_AFFICHE).
 */
import type { Produits } from '../../../entities/produits';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeProduit = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer (Erreur), mot pour mot. */
export const AUCUNE_LIGNE_PRODUIT = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer (volet « Liste »). */
export const QUESTION_SUPPRESSION_PRODUIT = 'Confirmez vous la suppression des lignes sélectionnées ?';

/** Message d'origine de Supprimer quand la base refuse la suppression (Info), suivi du détail technique. */
export const SUPPRESSION_REFUSEE_PRODUIT = 'La suppression a été refusé.';
export const DETAIL_REFUS_PRODUIT = 'Détail technique du refus :';

/** Titre affiché à la place du nom de la fenêtre d'origine (MaFenêtre..Nom) dans le message [PRO-R14]. */
export const TITRE_LISTE_PRODUITS = 'Liste des produits';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation (borne incluse). */
export const SEUIL_PRODUITS_NOMBREUX = 1000;

/** Lignes par page de la liste (consigne : jamais plus de 50 lignes d'une table à la fois). */
export const LIGNES_PAR_PAGE_PRODUITS = 50;

/**
 * Règle d'origine : [PRO-R12] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer : [PRO-R15].
 */
export function aucunProduitChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [PRO-R13] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationProduits(nombre: number): boolean {
  return nombre >= SEUIL_PRODUITS_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche ([PRO-R13]), pour `nombre` fiches sélectionnées. */
export function questionProduitsNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Message d'origine du refus de suppression (Supprimer, Info), avec le détail rendu par l'API. */
export function messageSuppressionProduitRefusee(detail: string): string {
  return `${SUPPRESSION_REFUSEE_PRODUIT} ${DETAIL_REFUS_PRODUIT} ${detail}`;
}

/**
 * Règle d'origine : [PRO-R14] Genere_Filtre : liste ouverte en sélection (BtnOK visible) et produit inactif choisi →
 * erreur « [titre] Le produit [code]-[libellé] est inactif. Il n'est pas possible de le sélectionner. Suppression du
 * produit de la sélection. », puis le produit sort de la sélection.
 */
export function messageProduitInactif(code: string, libelle: string): string {
  return `${TITRE_LISTE_PRODUITS} — Le produit ${code}-${libelle} est inactif. Il n'est pas possible de le sélectionner. Suppression du produit de la sélection.`;
}

/** [PRO-R14] : lignes choisies gardées (actives) et messages des lignes retirées (inactives). */
export function produitsSelectionnables(lignes: readonly Produits[]): { gardees: Produits[]; messages: string[] } {
  const gardees: Produits[] = [];
  const messages: string[] = [];
  for (const ligne of lignes) {
    if (ligne.ESTINACTIF === true) messages.push(messageProduitInactif(ligne.CODE_PRODUIT ?? '', ligne.LIBELLE ?? ''));
    else gardees.push(ligne);
  }
  return { gardees, messages };
}

/** Valeur du sélecteur d'origine Sel_Actif : « 1 » actifs, « 2 » inactifs, « 3 » tous. */
export type FiltreActifProduit = '1' | '2' | '3';

/** Choix du sélecteur, libellés de la maquette (docs/maquettes/table_produits.html). */
export const FILTRES_ACTIF_PRODUIT: ReadonlyArray<{ valeur: FiltreActifProduit; libelle: string }> = [
  { valeur: '1', libelle: 'Actifs' },
  { valeur: '2', libelle: 'Inactifs' },
  { valeur: '3', libelle: 'Tous' },
];

/**
 * Origine (RAD_AFFICHE, selon Sel_Actif) : « 1 » → PESTINACTIF = faux, « 2 » → vrai, « 3 » → null (tous).
 * Un ESTINACTIF absent compte comme actif (déduction).
 */
export function filtrerSelonActif(lignes: readonly Produits[], filtre: FiltreActifProduit): Produits[] {
  if (filtre === '1') return lignes.filter((ligne) => ligne.ESTINACTIF !== true);
  if (filtre === '2') return lignes.filter((ligne) => ligne.ESTINACTIF === true);
  return [...lignes];
}

/** Recherche de la maquette : code ou libellé contenant le texte, sans tenir compte de la casse. */
export function filtrerParRecherche(lignes: readonly Produits[], texte: string): Produits[] {
  const cherche = texte.trim().toLowerCase();
  if (cherche === '') return [...lignes];
  return lignes.filter((ligne) => `${ligne.CODE_PRODUIT ?? ''} ${ligne.LIBELLE ?? ''}`.toLowerCase().includes(cherche));
}

/** Identifiant d'une ligne de PRODUITS, s'il est connu. */
export function idProduit(ligne: Produits): number | undefined {
  return ligne.IDPRODUITS === undefined || ligne.IDPRODUITS === null ? undefined : Number(ligne.IDPRODUITS);
}

/** Ordre d'affichage : par identifiant croissant (déduction : l'ordre de la requête d'origine n'est pas documenté). */
export function trierProduits(lignes: readonly Produits[]): Produits[] {
  return [...lignes].sort((a, b) => (idProduit(a) ?? 0) - (idProduit(b) ?? 0));
}

/** Sélection d'une table multisélection : un clic choisit la seule ligne ; Ctrl+clic ajoute ou retire la ligne. */
export function basculerProduit(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table. */
export function produitsChoisisDansLOrdre(lignes: readonly Produits[], selection: Iterable<number>): number[] {
  const choisis = new Set<number>(selection);
  return lignes.map(idProduit).filter((id): id is number => id !== undefined && choisis.has(id));
}

/** Nombre de pages de la liste (au moins une). */
export function nombrePagesProduits(total: number): number {
  return Math.max(1, Math.ceil(total / LIGNES_PAR_PAGE_PRODUITS));
}

/** Page bornée entre la première et la dernière. */
export function pageBorneeProduits(page: number, total: number): number {
  return Math.min(Math.max(page, 0), nombrePagesProduits(total) - 1);
}

/** Bornes (rangs à partir de 1) de la page `page` (à partir de 0) ; 0 et 0 pour une liste vide. */
export function bornesPageProduits(page: number, total: number): { debut: number; fin: number } {
  if (total === 0) return { debut: 0, fin: 0 };
  const debut = page * LIGNES_PAR_PAGE_PRODUITS + 1;
  return { debut, fin: Math.min(debut + LIGNES_PAR_PAGE_PRODUITS - 1, total) };
}

/** Lignes de la page `page` (à partir de 0) : 50 au plus. */
export function lignesPageProduits<T>(lignes: readonly T[], page: number): T[] {
  const debut = page * LIGNES_PAR_PAGE_PRODUITS;
  return lignes.slice(debut, debut + LIGNES_PAR_PAGE_PRODUITS);
}

/** Libellé du nombre de produits affichés (badge de la carte, colonne « Somme » du pied). */
export function libelleNombreProduits(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} produit${nombre > 1 ? 's' : ''}`;
}
