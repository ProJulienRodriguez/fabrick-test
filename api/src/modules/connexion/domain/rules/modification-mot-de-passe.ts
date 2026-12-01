import { BusinessError } from '../../../../core/errors/business-error';
import { exigerCriteres } from './criteres-mot-de-passe';

/*
 * Contrôles de « Enregistrer le mot de passe » (Connexion, Enregistrer le mot de passe.Clic), dans
 * l'ordre d'origine. Ces contrôles n'ont pas d'identifiant de règle dans les documents : ils sont
 * numérotés ici par leur rang dans la procédure (contrôle n° 1 à 5), sans identifiant inventé.
 *   1. SI PAS Nouveau mot de passe.EstValide → message illisible (critères, criteres-mot-de-passe.ts)
 *   2. SI Nouveau mot de passe = Ancien mot de passe → message illisible
 *   3. SI PAS gpwVérifieMotDePasse(Login (nom d'utilisateur), Ancien mot de passe) → message illisible
 *   4. SI PAS Controle_Validite_Redondance_MotPasse() → « Le mot de passe saisi est égal à un des trois derniers mots de passe utilisé. »
 *   5. SI PAS gpwModifieUtilisateur(goUtilisateur) → message illisible
 */

/** Message de la cible pour le contrôle n° 2 : texte d'origine illisible (<§R119fb9831ab405f0§>). */
export const MESSAGE_NOUVEAU_EGAL_ANCIEN = 'Le nouveau mot de passe doit être différent de l’ancien.';
/** Message de la cible pour le contrôle n° 3 : texte d'origine illisible (<§R119fb9831ab505f0§>). */
export const MESSAGE_ANCIEN_INCORRECT = 'L’ancien mot de passe est incorrect.';
/** Contrôle n° 4 : message d'origine, mot pour mot. */
export const MESSAGE_MOT_DE_PASSE_DEJA_UTILISE = 'Le mot de passe saisi est égal à un des trois derniers mots de passe utilisé.';
/** Message de la cible pour le contrôle n° 5 : texte d'origine illisible (<§R119fb9831ab605f0§>). */
export const MESSAGE_MODIFICATION_ECHOUEE = 'La modification du mot de passe a échoué.';

/** Contrôle n° 1 : le nouveau mot de passe respecte les critères. */
export function exigerNouveauMotDePasseValide(nouveau: string): void {
  exigerCriteres(nouveau);
}

/** Contrôle n° 2 : le nouveau mot de passe diffère de l'ancien (égalité stricte de chaînes). */
export function exigerNouveauDifferentDeLAncien(nouveau: string, ancien: string): void {
  if (nouveau === ancien) throw new BusinessError('invalid', MESSAGE_NOUVEAU_EGAL_ANCIEN);
}

/** Contrôle n° 3 : l'ancien mot de passe a été vérifié (gpwVérifieMotDePasse). */
export function exigerAncienMotDePasseVerifie(verifie: boolean): void {
  if (!verifie) throw new BusinessError('invalid', MESSAGE_ANCIEN_INCORRECT);
}

/**
 * Contrôle n° 4 : Controle_Validite_Redondance_MotPasse — le nouveau mot de passe n'est égal à aucun
 * de MotPasse1, MotPasse2, MotPasse3 (pas de ligne d'historique : aucun refus).
 * @param correspondances le nouveau mot de passe correspond-il à chacune des trois empreintes ?
 */
export function exigerMotDePasseNonReutilise(correspondances: readonly boolean[]): void {
  if (correspondances.some(Boolean)) throw new BusinessError('invalid', MESSAGE_MOT_DE_PASSE_DEJA_UTILISE);
}

/** Contrôle n° 5 : la modification du compte a réussi (gpwModifieUtilisateur). */
export function exigerModificationReussie(reussie: boolean): void {
  if (!reussie) throw new BusinessError('invalid', MESSAGE_MODIFICATION_ECHOUEE);
}
