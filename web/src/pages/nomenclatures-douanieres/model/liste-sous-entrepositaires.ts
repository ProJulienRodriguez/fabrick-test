/*
 * Liste des sous entrepositaires (Liste des sous entrepositaires, modèle Modele_Table_Mere) : sélection des lignes,
 * jointure avec le site et messages d'origine (docs/origine/table_sous_entrepositaires.md).
 */
import type { SitesDistilleries } from '../../../entities/sites-distilleries';
import type { SousEntrepositaires } from '../../../entities/sous-entrepositaires';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeSousEntrepositaire = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer, mot pour mot. */
export const AUCUNE_LIGNE_SOUS_ENTREPOSITAIRE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION_SOUS_ENTREPOSITAIRE = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_SOUS_ENTREPOSITAIRE = 'Supprimer';

/** Message d'origine de Supprimer (Info) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_SOUS_ENTREPOSITAIRE = 'La suppression a été refusé.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_SOUS_ENTREPOSITAIRES_NOMBREUX = 1000;

/** Ligne affichée : le sous-entrepositaire et, par jointure sur le site, son code et son libellé. */
export interface LigneSousEntrepositaire extends SousEntrepositaires {
  CODE_SITE?: string;
  LIBELLE_SITE?: string;
}

/**
 * Règle d'origine : [NOM-R2] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ».
 * Règle d'origine : [NOM-R4] Supprimer : TableSelectOccurrence = 0 → même message.
 */
export function aucunSousEntrepositaireChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [NOM-R3] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationSousEntrepositaires(nombre: number): boolean {
  return nombre >= SEUIL_SOUS_ENTREPOSITAIRES_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionSousEntrepositairesNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de SOUS_ENTREPOSITAIRES, s'il est connu. */
export function idSousEntrepositaire(ligne: SousEntrepositaires): number | undefined {
  return ligne.IDSOUS_ENTREPOSITAIRES === undefined || ligne.IDSOUS_ENTREPOSITAIRES === null ? undefined : Number(ligne.IDSOUS_ENTREPOSITAIRES);
}

/**
 * Ordre d'affichage : par identifiant croissant (première colonne). Déduction : l'ordre de la requête de la table
 * n'est pas dans les documents.
 */
export function trierSousEntrepositaires<T extends SousEntrepositaires>(lignes: readonly T[]): T[] {
  return [...lignes].sort((a, b) => (idSousEntrepositaire(a) ?? 0) - (idSousEntrepositaire(b) ?? 0));
}

/** Clic : la seule ligne cliquée ; Ctrl+clic : la ligne est ajoutée au choix ou retirée. */
export function basculerSousEntrepositaire(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function sousEntrepositairesChoisisDansLOrdre(lignes: readonly SousEntrepositaires[], selection: readonly number[]): number[] {
  return lignes.map(idSousEntrepositaire).filter((id): id is number => id !== undefined && selection.includes(id));
}

/**
 * Jointure de Req_Table_SOUS_ENTREPOSITAIRES : CODE_SITE et LIBELLE du site, pris par IDSITES_DISTILLERIES. Site
 * inconnu ou liste de sites vide : cellules vides.
 */
export function lignesAffichees(sousEntrepositaires: readonly SousEntrepositaires[], sites: readonly SitesDistilleries[]): LigneSousEntrepositaire[] {
  const parId = new Map<number, SitesDistilleries>();
  for (const site of sites) {
    if (site.IDSITES_DISTILLERIES !== undefined && site.IDSITES_DISTILLERIES !== null) parId.set(Number(site.IDSITES_DISTILLERIES), site);
  }
  return sousEntrepositaires.map((ligne) => {
    const cle = ligne.IDSITES_DISTILLERIES === undefined || ligne.IDSITES_DISTILLERIES === null ? undefined : Number(ligne.IDSITES_DISTILLERIES);
    const site = cle === undefined ? undefined : parId.get(cle);
    return { ...ligne, CODE_SITE: site?.CODE_SITE, LIBELLE_SITE: site?.LIBELLE };
  });
}

/** Message d'origine de Controle_Champ_Obligatoire (procedures-3.md, l. 20), sans le titre du module (::sModule). */
export const CHAMPS_OBLIGATOIRES_SOUS_ENTREPOSITAIRE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Rang borné dans la sélection parcourue (Premier, Precedent, Suivant, Dernier) ; -1 sans sélection. */
export function rangSousEntrepositaire(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/** Saisies contrôlées par Controle_Fiche_Local de la fiche sous-entrepositaire. */
export interface SaisiesObligatoiresSousEntrepositaire {
  IDSITES_DISTILLERIES: string;
  CODE_SOUS_ENTREPOSITAIRE: string;
  LIBELLE: string;
  NUM_ACCISE: string;
}

/**
 * Règle d'origine (Fiche Sous Entrepositaire.Controle_Fiche_Local, l. 16 à 19) : « * Site distillerie : »,
 * « * Code : », « * Libellé : » et « * Numéro d'accise : » sont obligatoires
 * (gclFiche:Controle_Champ_Obligatoire_Unitaire : vide = manquant).
 */
export function champsSousEntrepositaireManquants(saisies: SaisiesObligatoiresSousEntrepositaire): boolean {
  return [saisies.IDSITES_DISTILLERIES, saisies.CODE_SOUS_ENTREPOSITAIRE, saisies.LIBELLE, saisies.NUM_ACCISE].some((valeur) => valeur.trim() === '');
}

/** Libellé du nombre de lignes (colonne « Somme » du pied de table). */
export function libelleNombreSousEntrepositaires(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} sous-entrepositaire${nombre > 1 ? 's' : ''}`;
}
