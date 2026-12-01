/*
 * Liste des liens internets (Liste des liens internets, modèle Modele_Table_Mere) et fiche lien internet
 * (Lien Internet, modèle Modele_Fiche_Mere) : ordre, parcours des fiches, types de lien et contrôle de saisie
 * (docs/origine/table_lien_internet.md, docs/origine/fiche_lien_internet.md). Les messages et la sélection communs
 * aux listes du lot sont dans ./liste-envois-courriels.
 */
import type { LienInternet } from '../../../entities/lien-internet';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeLien = 'Création' | 'Modif' | 'Visu';

/** Verbe de confirmation de Supprimer sur le volet « Liste » (sVerbeConfirmation), boutons « %2 » / « Ne pas %2 ». */
export const VERBE_SUPPRESSION = 'Supprimer';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-3.md), sans le titre du module (::sModule). */
export const CHAMPS_OBLIGATOIRES_LIEN = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Identifiant d'une ligne de LIEN_INTERNET, s'il est connu. */
export function idLien(ligne: LienInternet): number | undefined {
  return ligne.IDLIEN_INTERNET === undefined || ligne.IDLIEN_INTERNET === null ? undefined : Number(ligne.IDLIEN_INTERNET);
}

/**
 * Ordre d'affichage : par identifiant croissant (première colonne). Déduction : l'ordre de la requête d'origine
 * n'est pas dans les documents.
 */
export function trierLiens(lignes: readonly LienInternet[]): LienInternet[] {
  return [...lignes].sort((a, b) => (idLien(a) ?? 0) - (idLien(b) ?? 0));
}

/**
 * Règle d'origine (Lien Internet.Controle_Fiche_Local, l. 17 à 19) : « * Famille : », « * Désignation : » et
 * « * Adresse : » sont obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire : vide = manquant).
 */
export function champsLienManquants(famille: string, designation: string, adresse: string): boolean {
  return famille.trim() === '' || designation.trim() === '' || adresse.trim() === '';
}

/** Rang borné dans les fiches parcourues (Premier, Précédent, Suivant, Dernier) ; -1 sans fiche. */
export function rangBorne(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/** Type de lien proposé par le sélecteur « Type de lien » (SEL_type → IDTypeLien). */
export interface TypeLien {
  id: number;
  libelle: string;
}

/**
 * Types de lien distincts présents dans les lignes lues, par identifiant croissant.
 * À reprendre : la liste d'origine du sélecteur SEL_type est absente des documents ; on ne propose que les types
 * déjà enregistrés, sans inventer de libellé.
 */
export function typesDeLien(lignes: readonly LienInternet[]): TypeLien[] {
  const parId = new Map<number, string>();
  for (const ligne of lignes) {
    if (ligne.IDTypeLien === undefined || ligne.IDTypeLien === null) continue;
    const id = Number(ligne.IDTypeLien);
    if (!parId.has(id)) parId.set(id, ligne.Libelle_TypeLien ?? '');
  }
  return [...parId.entries()].sort(([a], [b]) => a - b).map(([id, libelle]) => ({ id, libelle }));
}

/** Libellé du nombre de liens (colonne « Somme » du pied de table). */
export function libelleNombreLiens(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} lien${nombre > 1 ? 's' : ''}`;
}
