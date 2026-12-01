import { BusinessError } from '../../../../core/errors/business-error';
import type { DroitsGroupe } from '../groupe';

/*
 * Gestion des groupes d'utilisateurs (docs/origine/fen_gestiongroupes.md, docs/specs/fen_gestiongroupes.md). Le code de la
 * classe C_Groupe (EnregistreNouveau, EnregistreModifications, Supprimer) est absent (DEC-11) : les
 * conditions viennent de la spécification. Identifiants [COM-R309] (Supprimer), [COM-R311] (Modifier), [COM-R312] (Créer) :
 * rattachement de la traçabilité de la fabrique (recette GestionDesGroupesDUtilisateurs.spec.ts, page du lot).
 */

export const MESSAGE_ECHEC_MISE_A_JOUR_GROUPE = "Echec de la mise a jour du groupe d'utilisateur.";
export const MESSAGE_GROUPE_UTILISE =
  "Des utilisateurs sont associés à ce groupe d'utilisateurs. Vous devez les associer à un autre groupe, avant de pouvoir supprimer celui-ci.";
export const MESSAGE_NOM_GROUPE_DEJA_UTILISE = 'Le nom du groupe que vous avez saisi est déjà utilisé. Veuillez en choisir un autre.';
/**
 * Hypothèse (DEC-11) : message de la cible, absent à l'origine (décision « Gestion des groupes d'utilisateurs › Créer avec un nom
 * de groupe vide »). À reprendre : comportement de C_Groupe:EnregistreNouveau pour un nom vide.
 */
export const MESSAGE_NOM_GROUPE_VIDE = "Veuillez saisir le nom du groupe d'utilisateurs.";

/**
 * VerifierEtatInterrupteurs (fen_gestiongroupes.md l. 92-119) : sans privilège de lecture, les privilèges
 * d'écriture et de suppression sont grisés et remis à 0. Appliqué par le serveur (décision « Question L12 »).
 */
export function normaliserDroits(droits: DroitsGroupe): DroitsGroupe {
  if (droits.DroitLecture) return { ...droits };
  return { DroitLecture: false, DroitEcriture: false, DroitSuppression: false };
}

/** Hypothèse prudente (DEC-11, décision du référent) : nom de groupe exactement vide refusé avant toute écriture. */
export function verifierNomGroupeSaisi(codeGroupe: string): void {
  if (codeGroupe === '') throw new BusinessError('invalid', MESSAGE_NOM_GROUPE_VIDE);
}

/**
 * [COM-R312] Créer : si :CodeGroupe <> "" ET HLitRecherchePremier(Groupe, CodeGroupe, :CodeGroupe)
 * → « Le nom du groupe que vous avez saisi est déjà utilisé. Veuillez en choisir un autre. »
 */
export function verifierNomGroupeLibre(codeGroupe: string, groupeExiste: boolean): void {
  if (codeGroupe !== '' && groupeExiste) throw new BusinessError('invalid', MESSAGE_NOM_GROUPE_DEJA_UTILISE);
}

/**
 * [COM-R309] Supprimer : si HLitRecherchePremier(Utilisateur, CodeGroupe, :CodeGroupe)
 * → « Des utilisateurs sont associés à ce groupe d'utilisateurs. … »
 */
export function verifierGroupeSansUtilisateur(utilisateurAssocie: boolean): void {
  if (utilisateurAssocie) throw new BusinessError('invalid', MESSAGE_GROUPE_UTILISE);
}

/**
 * [COM-R311] Modifier : si :CodeGroupe <> "" ET HLitRecherchePremier(Groupe, CodeGroupe, :CodeGroupe) ET
 * PAS (HModifie(Groupe)) → « Echec de la mise a jour du groupe d'utilisateur. »
 */
export function verifierMiseAJourGroupe(codeGroupe: string, groupeTrouve: boolean, modificationReussie: boolean): void {
  if (codeGroupe !== '' && groupeTrouve && !modificationReussie) {
    throw new BusinessError('invalid', MESSAGE_ECHEC_MISE_A_JOUR_GROUPE);
  }
}
