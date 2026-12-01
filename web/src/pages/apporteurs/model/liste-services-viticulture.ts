/*
 * Liste des services de viticulture (Liste des services de viticulture, modèle Modele_Table_Mere) et Fiche service de viticulture
 * (Fiche service de viticulture, modèle Modele_Fiche_Mere) : sélection des lignes, parcours des fiches sélectionnées et
 * messages d'origine (docs/origine/table_viti_services.md, docs/origine/fiche_viti_services.md).
 */
import type { VitiServices } from '../../../entities/viti-services';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeServiceViti = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer (Modele_Table_Mere), mot pour mot. */
export const AUCUNE_LIGNE_SERVICE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage, l. 554) et son verbe de confirmation (l. 555). */
export const QUESTION_SUPPRESSION_SERVICE = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_SERVICE = 'Supprimer';

/** Message d'origine de Supprimer (Info, l. 594) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_SERVICE = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-6.md), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_SERVICE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_SERVICES_NOMBREUX = 1000;

/**
 * Règle d'origine : [APP2-R2] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer : [APP2-R4].
 */
export function aucunServiceChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [APP2-R3] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationServices(nombre: number): boolean {
  return nombre >= SEUIL_SERVICES_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionServicesNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de VITI_SERVICES, s'il est connu. */
export function idService(ligne: VitiServices): number | undefined {
  return ligne.IDVITI_SERVICES === undefined || ligne.IDVITI_SERVICES === null ? undefined : Number(ligne.IDVITI_SERVICES);
}

/**
 * Ordre d'affichage : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * Req_Table_VITI_SERVICES n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierServices(lignes: readonly VitiServices[]): VitiServices[] {
  return [...lignes].sort((a, b) => (idService(a) ?? 0) - (idService(b) ?? 0));
}

/** Table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic l'ajoute au choix ou l'en retire. */
export function basculerService(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function servicesChoisisDansLOrdre(lignes: readonly VitiServices[], selection: readonly number[]): number[] {
  const choisis = new Set(selection);
  return lignes.map(idService).filter((id): id is number => id !== undefined && choisis.has(id));
}

/** Nombre de lignes affichées par page de la liste (pagination des listes du lot). */
export const SERVICES_PAR_PAGE = 50;

/**
 * Page de la liste : rang de page borné et lignes de cette page. La sélection (Ctrl+A, Garder, Somme) porte sur toutes
 * les lignes affichées, pas seulement sur la page.
 */
export function pageDeServices<T>(lignes: readonly T[], page: number, parPage: number = SERVICES_PAR_PAGE): { page: number; nombrePages: number; lignes: T[] } {
  const nombrePages = Math.max(1, Math.ceil(lignes.length / parPage));
  const bornee = Math.min(Math.max(page, 0), nombrePages - 1);
  return { page: bornee, nombrePages, lignes: lignes.slice(bornee * parPage, (bornee + 1) * parPage) };
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangService(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche service de viticulture.Controle_Fiche_Local, l. 16 et 17) : « * Code : » et « * Libellé : » sont
 * obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire, rubriques texte : vide = manquant).
 */
export function champsServiceManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de services (colonne « Somme » du pied de table). */
export function libelleNombreServices(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} service${nombre > 1 ? 's' : ''}`;
}
