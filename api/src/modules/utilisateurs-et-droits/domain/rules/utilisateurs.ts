import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Création/Modification d'un utilisateur (docs/origine/fen_utilisateur.md) et Gestion des utilisateurs
 * (docs/origine/fen_gestionutilisateurs.md). Le code des classes C_Utilisateur et C_Groupe est absent (DEC-11).
 * Les contrôles de VerifierChamp n'ont pas d'identifiant dans les documents : ils sont cités par leur procédure.
 */

export const MESSAGE_LOGIN_INVALIDE =
  "Le nom d'utilisateur ne peut être composé que de chiffres et de lettres et doit comporter entre 4 et 20 caractères.";
export const MESSAGE_MOT_DE_PASSE_INVALIDE =
  'Le mot de passe ne peut être composé que de chiffres et de lettres et ne doit pas dépasser 20 caractères.';
export const MESSAGE_CONFIRMATION_ERRONEE = 'La confirmation du mot de passe est erronée.';
export const MESSAGE_ENREGISTREMENT_IMPOSSIBLE =
  "Impossible d'enregistrer le nouvel utilisateur. Ce nom d'utilisateur existe peut être déjà, essayez-en un autre.";
/**
 * « Erreur lors de la modification de l'utilisateur : » + HErreurInfo() à l'origine : le détail technique
 * de la base n'est jamais renvoyé à l'utilisateur ; seul le début du message d'origine est gardé.
 */
export const MESSAGE_ERREUR_MODIFICATION = "Erreur lors de la modification de l'utilisateur :";
export const MESSAGE_UTILISATEUR_CONNECTE =
  "L'utilisateur que vous souhaitez supprimer est connecté. Vous ne pouvez pas supprimer un utilisateur connecté.";
export const QUESTION_SUPPRESSION_UTILISATEUR = 'Etes-vous sûr de vouloir supprimer cet utilisateur ?';

export function messageGroupeObligatoire(login: string): string {
  return `Veuillez choisir le groupe d'utilisateurs auquel appartiendra ${login}.`;
}

/** VérifieExpressionRégulière vérifie la chaîne entière (déduction : comportement documenté de WinDev). */
const LOGIN_VALIDE = /^[a-zA-Z0-9]{4,20}$/;
const MOT_DE_PASSE_VALIDE = /^[a-zA-Z0-9]{0,20}$/;

/** Champs contrôlés par VerifierChamp (Login (nom d'utilisateur), Mot de passe, Confirmation du mot de passe, Groupe d'utilisateurs). */
export interface ChampsUtilisateur {
  login: string;
  motDePasse: string;
  confirmation: string;
  codeGroupe: string;
}

/**
 * Création/Modification d'un utilisateur.VerifierChamp, dans l'ordre d'origine (premier contrôle en échec seulement) :
 * - l. 19 : PAS VérifieExpressionRégulière(Login (nom d'utilisateur), "[a-zA-Z0-9]{4,20}") → MESSAGE_LOGIN_INVALIDE
 * - l. 25 : PAS VérifieExpressionRégulière(Mot de passe, "[a-zA-Z0-9]{0,20}") → MESSAGE_MOT_DE_PASSE_INVALIDE
 * - l. 31 : Mot de passe <> Confirmation du mot de passe → MESSAGE_CONFIRMATION_ERRONEE
 * - l. 37 : Groupe d'utilisateurs = "" → « Veuillez choisir le groupe d'utilisateurs auquel appartiendra %1. » (%1 = Login (nom d'utilisateur))
 */
export function verifierChamps({ login, motDePasse, confirmation, codeGroupe }: ChampsUtilisateur): void {
  if (!LOGIN_VALIDE.test(login)) throw new BusinessError('invalid', MESSAGE_LOGIN_INVALIDE);
  if (!MOT_DE_PASSE_VALIDE.test(motDePasse)) throw new BusinessError('invalid', MESSAGE_MOT_DE_PASSE_INVALIDE);
  if (motDePasse !== confirmation) throw new BusinessError('invalid', MESSAGE_CONFIRMATION_ERRONEE);
  if (codeGroupe === '') throw new BusinessError('invalid', messageGroupeObligatoire(login));
}

/**
 * Création/Modification d'un utilisateur.Créer (l. 17) : SI VerifierChamp() ET C_Groupe::Charger(Groupe d'utilisateurs) <> Null ET
 * PAS InstUtilisateur:EnregistreNouveau(gsProvider) → MESSAGE_ENREGISTREMENT_IMPOSSIBLE. EnregistreNouveau
 * renvoie Faux si le login est déjà présent (contrôle interne « bEstDansMySQL ET HTrouve() », spécification ;
 * déduction : le reste de la méthode est absent, DEC-11).
 */
export function verifierLoginLibre(loginExiste: boolean): void {
  if (loginExiste) throw new BusinessError('invalid', MESSAGE_ENREGISTREMENT_IMPOSSIBLE);
}

/**
 * Création/Modification d'un utilisateur.Modifier (l. 15) : SI VerifierChamp() ET C_Groupe::Charger(Groupe d'utilisateurs) <> Null ET
 * PAS InstUtilisateur:EnregistreModifications(gsProvider) → « Erreur lors de la modification de l'utilisateur : … ».
 */
export function verifierModificationEnregistree(reussie: boolean): void {
  if (!reussie) throw new BusinessError('invalid', MESSAGE_ERREUR_MODIFICATION);
}

/**
 * [COM-R313] Supprimer l'utilisateur : si EstConnecte(:Login) → « L'utilisateur que vous souhaitez supprimer
 * est connecté. Vous ne pouvez pas supprimer un utilisateur connecté. »
 */
export function verifierUtilisateurNonConnecte(connecte: boolean): void {
  if (connecte) throw new BusinessError('invalid', MESSAGE_UTILISATEUR_CONNECTE);
}
