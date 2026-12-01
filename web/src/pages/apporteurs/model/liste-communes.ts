/*
 * Liste des communes de déclaration (Liste des communes de déclaration, modèle Modele_Table_Mere) et fiche commune de déclaration
 * (fiche commune de déclaration, modèle Modele_Fiche_Mere) : sélection des lignes, parcours des fiches sélectionnées et
 * messages d'origine (docs/origine/table_viti_communes.md, docs/origine/fiche_viti_communes.md).
 */
import type { VitiCommunes } from '../../../entities/viti-communes';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeCommune = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche (l. 52) et de Supprimer (l. 40), mot pour mot. */
export const AUCUNE_LIGNE_COMMUNE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage, l. 556) et son verbe de confirmation (l. 557). */
export const QUESTION_SUPPRESSION_COMMUNE = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_COMMUNE = 'Supprimer';

/** Message d'origine de Supprimer (Info, l. 596) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_COMMUNE = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-6.md, l. 20), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_COMMUNE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche (l. 62) à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_COMMUNES_NOMBREUSES = 1000;

/**
 * Règle d'origine : [APP2-R7] Ouvre_Fiche (l. 52), en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer (l. 40) : [APP2-R9].
 */
export function aucuneCommuneChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [APP2-R8] Ouvre_Fiche (l. 62), en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne
 * incluse) → question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationCommunes(nombre: number): boolean {
  return nombre >= SEUIL_COMMUNES_NOMBREUSES;
}

/** Question d'origine d'Ouvre_Fiche (l. 62), pour `nombre` fiches sélectionnées. */
export function questionCommunesNombreuses(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de VITI_COMMUNES, s'il est connu. */
export function idCommune(ligne: VitiCommunes): number | undefined {
  return ligne.IDVITI_COMMUNES === undefined || ligne.IDVITI_COMMUNES === null ? undefined : Number(ligne.IDVITI_COMMUNES);
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * Req_Table_VITI_COMMUNES n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierCommunes(lignes: readonly VitiCommunes[]): VitiCommunes[] {
  return [...lignes].sort((a, b) => (idCommune(a) ?? 0) - (idCommune(b) ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic (ou la case de la
 * ligne) ajoute la ligne au choix ou l'en retire.
 */
export function basculerCommune(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/**
 * Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n) : ce sont les fiches
 * que la fiche parcourt.
 */
export function communesChoisiesDansLOrdre(lignes: readonly VitiCommunes[], selection: readonly number[]): number[] {
  const choisies = new Set(selection);
  return lignes.map(idCommune).filter((id): id is number => id !== undefined && choisies.has(id));
}

/** Nombre de lignes affichées par page de la liste (pagination des listes du lot, comme la liste des apporteurs). */
export const COMMUNES_PAR_PAGE = 50;

/**
 * Page de la liste : rang de page borné et lignes de cette page. La sélection (Ctrl+A, Garder, Somme) porte sur toutes
 * les lignes affichées, pas seulement sur la page.
 */
export function pageDeCommunes<T>(lignes: readonly T[], page: number, parPage: number = COMMUNES_PAR_PAGE): { page: number; nombrePages: number; lignes: T[] } {
  const nombrePages = Math.max(1, Math.ceil(lignes.length / parPage));
  const bornee = Math.min(Math.max(page, 0), nombrePages - 1);
  return { page: bornee, nombrePages, lignes: lignes.slice(bornee * parPage, (bornee + 1) * parPage) };
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangCommune(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (fiche commune de déclaration.Controle_Fiche_Local, l. 16 et 17) : « * Code : » et « * Nom : » sont
 * obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire, rubriques texte : vide = manquant).
 */
export function champsCommuneManquants(code: string, nom: string): boolean {
  return code.trim() === '' || nom.trim() === '';
}

/** Libellé du nombre de communes (colonne « Somme » du pied de table). */
export function libelleNombreCommunes(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} commune${nombre > 1 ? 's' : ''}`;
}

/**
 * Libellé d'une ligne de référentiel liée (colonnes « Recette » et « Code service » de Req_Table_VITI_COMMUNES :
 * VITI_RECETTES_DOUANES.LIBELLE, VITI_SERVICES.LIBELLE), par son identifiant ; vide sans liaison.
 */
export function libelleLie(parId: ReadonlyMap<number, string>, id: unknown): string {
  if (id === undefined || id === null || id === '') return '';
  return parId.get(Number(id)) ?? '';
}
