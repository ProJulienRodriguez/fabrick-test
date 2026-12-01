import { BusinessError } from '../../../../core/errors/business-error';
import { exigerCriteres } from './criteres-mot-de-passe';

/*
 * Règles de « Se connecter » (Connexion, Se connecter.Clic, procédures internes
 * ConnexionClassique et FinConnexion). Mode classique seulement (gbModeBaaS = Faux par défaut).
 * Hors périmètre (décision « Périmètre du lot L19 ») : [CON-R6] et [CON-R7] (double authentification).
 */

/** Résultat de gpwLogin traduit dans la cible : gpwOk, gpwErreur, gpwUtilisateurInconnu, gpwMotPasseInvalide, autre code. */
export type ResultatAuthentification = 'ok' | 'erreur' | 'utilisateur_inconnu' | 'mot_de_passe_invalide' | 'autre';

/** Message de la cible pour [CON-R8] : texte d'origine illisible (<§R119fb9831aa105f0§>). */
export const MESSAGE_ERREUR_AUTHENTIFICATION = 'La connexion a échoué.';
/** Message de la cible pour [CON-R9] : texte d'origine illisible (<§R119fb9831aa205f0§>). */
export const MESSAGE_IDENTIFIANTS_INCORRECTS = 'Identifiant ou mot de passe incorrect.';
/**
 * [CON-R10] message d'origine « Erreur de connexion » + RC + ErreurInfo(errRésumé) : le résumé
 * technique n'est pas transmis à l'utilisateur (pas de détail technique dans un message).
 */
export const MESSAGE_ERREUR_DE_CONNEXION = 'Erreur de connexion';

/**
 * [CON-R5] Connexion › Se connecter : si goUtilisateur.MotDePasseASaisir ET PAS Mot de passe.EstValide
 * → message (illisible à l'origine), la connexion s'arrête.
 */
export function exigerMotDePassePremiereIdentification(motDePasseASaisir: boolean, motDePasse: string): void {
  if (motDePasseASaisir) exigerCriteres(motDePasse);
}

/**
 * FinConnexion(bConnexionOk, nCode) : la connexion a échoué → message selon le code.
 * [CON-R8] nCode = gpwErreur ; [CON-R9] gpwUtilisateurInconnu OU gpwMotPasseInvalide ; [CON-R10] autre cas.
 */
export function exigerConnexionReussie(resultat: ResultatAuthentification): void {
  switch (resultat) {
    case 'ok':
      return;
    // [CON-R8]
    case 'erreur':
      throw new BusinessError('invalid', MESSAGE_ERREUR_AUTHENTIFICATION);
    // [CON-R9]
    case 'utilisateur_inconnu':
    case 'mot_de_passe_invalide':
      throw new BusinessError('invalid', MESSAGE_IDENTIFIANTS_INCORRECTS);
    // [CON-R10]
    default:
      throw new BusinessError('invalid', MESSAGE_ERREUR_DE_CONNEXION);
  }
}
