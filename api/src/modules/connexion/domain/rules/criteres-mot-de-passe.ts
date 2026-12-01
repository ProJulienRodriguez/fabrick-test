import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Critères de sécurité d'un mot de passe : Connexion.VérificationCritères (modèle de champs
 * MDLC_GPU_WD_CRITEREMDP), appelée par EstValide des champs Mot de passe et Nouveau mot de passe.
 *   - 1 majuscule : Minuscule(sValeur) <> sValeur
 *   - 1 minuscule : Majuscule(sValeur) <> sValeur
 *   - taille minimale : Taille(sValeur) >= 12 (borne incluse)
 * La force du mot de passe (jauge) n'est qu'un affichage : elle reste à l'écran.
 */

/** Taille minimale d'origine (nTaille >= 12). */
export const TAILLE_MINIMALE_MOT_DE_PASSE = 12;

/**
 * Message de la cible : le texte d'origine (ressources <§R119fb9831aa005f0§> et <§R119fb9831ab305f0§>)
 * est illisible dans les sources ; phrase courte signalée dans le rapport du lot.
 */
export const MESSAGE_CRITERES_NON_RESPECTES = 'Le mot de passe ne respecte pas les critères de sécurité.';

/** Détail des critères, dans l'ordre d'origine (libellés d'origine illisibles : noms de la cible). */
export interface CriteresMotDePasse {
  majuscule: boolean;
  minuscule: boolean;
  tailleMinimale: boolean;
}

/** VérificationCritères : chaque critère, tel que calculé à l'origine. */
export function evaluerCriteres(valeur: string): CriteresMotDePasse {
  return {
    majuscule: valeur.toLowerCase() !== valeur,
    minuscule: valeur.toUpperCase() !== valeur,
    tailleMinimale: valeur.length >= TAILLE_MINIMALE_MOT_DE_PASSE,
  };
}

/** EstValide : tous les critères sont-ils respectés ? */
export function respecteCriteres(valeur: string): boolean {
  const { majuscule, minuscule, tailleMinimale } = evaluerCriteres(valeur);
  return majuscule && minuscule && tailleMinimale;
}

/** Refuse un mot de passe qui ne respecte pas les critères (SI PAS SAI_….EstValide). */
export function exigerCriteres(valeur: string): void {
  if (!respecteCriteres(valeur)) throw new BusinessError('invalid', MESSAGE_CRITERES_NON_RESPECTES);
}
