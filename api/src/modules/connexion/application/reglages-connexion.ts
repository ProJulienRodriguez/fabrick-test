import { env } from '../../../core/config/env';

/*
 * Réglages de la connexion, définis à ce seul endroit.
 */
export interface ReglagesConnexion {
  /**
   * PG_WDGPU_WD.nNombreSemainesMotPasseValide ([CON-R15]) : durée de validité d'un mot de passe, en semaines.
   * À reprendre : valeur inconnue (initialisation de PG_WDGPU_WD absente des sources). Décisions « Quelle est
   * la valeur de PG_WDGPU_WD.nNombreSemainesMotPasseValide » et « Question L19 » : réglage de la configuration
   * d'exploitation, non renseigné en production tant que la revue sécurité n'a pas fixé de durée (pas
   * d'expiration). La lecture de la variable d'environnement est demandée au lead back (core/config/env.ts,
   * seul lecteur de process.env) ; en attendant, la valeur d'exploitation est « non renseignée ».
   * Branchement attendu (une ligne) : semainesValiditeMotDePasse = env.connexion.semainesValiditeMotDePasse
   * (variable proposée CONNEXION_SEMAINES_VALIDITE_MDP, sans valeur par défaut). Les tests injectent la
   * valeur par REGLAGES_CONNEXION (doublure).
   */
  semainesValiditeMotDePasse: number | undefined;
}

/** Jeton d'injection des réglages de la connexion. */
export const REGLAGES_CONNEXION = 'REGLAGES_CONNEXION';

/** Réglages de l'exploitation. */
export const REGLAGES_CONNEXION_EXPLOITATION: ReglagesConnexion = {
  semainesValiditeMotDePasse: env.connexion.semainesValiditeMotDePasse,
};
