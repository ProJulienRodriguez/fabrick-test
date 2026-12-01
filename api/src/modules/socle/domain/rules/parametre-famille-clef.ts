import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Lecture d'un paramètre (Composant_Parametres.Parametre_Lit et Est_Parametre_Valide,
 * docs/origine/procedures.md l. 1921-1981 et procedures-6.md l. 2770-2807).
 */

/** Longueur maximale d'une famille et d'une clé (VARCHAR(50) de SYS_PARAMS_DEFINITIONS). */
export const LONGUEUR_MAX_FAMILLE_CLEF = 50;

export const MESSAGE_FAMILLE_INVALIDE = 'La famille doit être compris entre 0 et 50 caractéres';
export const MESSAGE_CLEF_INVALIDE = 'La clé doit être compris entre 0 et 50 caractéres';

export function messageParametreNonDefini(famille: string, clef: string): string {
  return `Le paramètre ${famille} ${clef} n'est pas défini comme un paramètre valide`;
}

function longueurInvalide(texte: string): boolean {
  return texte.length === 0 || texte.length > LONGUEUR_MAX_FAMILLE_CLEF;
}

/**
 * [COM-R3] SI Taille(sFamille) = 0 OU Taille(sFamille) > 50 → « La famille doit être compris entre 0 et 50 caractéres »
 * [COM-R4] SI Taille(sClef) = 0 OU Taille(sClef) > 50 → « La clé doit être compris entre 0 et 50 caractéres »
 */
export function verifierFamilleEtClef(famille: string, clef: string): void {
  if (longueurInvalide(famille)) throw new BusinessError('invalid', MESSAGE_FAMILLE_INVALIDE);
  if (longueurInvalide(clef)) throw new BusinessError('invalid', MESSAGE_CLEF_INVALIDE);
}

/**
 * [COM-R7] Est_Parametre_Valide renvoie Faux si (Famille, Clef) est absent de SYS_PARAMS_DEFINITIONS
 * (`estDefini` reçu en paramètre).
 * [COM-R5] SI PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)
 * → « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide ».
 * Renvoie faux si le paramètre n'est pas défini et que la lecture est silencieuse (l'appelant prend la valeur par défaut).
 */
export function verifierParametreDefini(famille: string, clef: string, estDefini: boolean, silencieux: boolean): boolean {
  if (estDefini) return true;
  if (!silencieux) throw new BusinessError('invalid', messageParametreNonDefini(famille, clef));
  return false;
}
