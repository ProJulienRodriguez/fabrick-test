import { BusinessError } from '../../../../core/errors/business-error';

/*
 * ZI_DR_SV8 › Déclarations globales : Composant_Parametres.Parametre_Lit("Apporteurs[DRSV8]", …) pour le produit SV8
 * et la zone viticole par défaut et le rendement prévisionnel (docs/origine/zi_dr_sv8.md l. 30-32), avec
 * bSilencieuxSiParamNonDefini = Faux. Contrôles avant lecture : docs/specs/zi_dr_sv8.md l. 99-101. La valeur est
 * lue par le port « paramètres » du socle (DEC-13).
 */

export const FAMILLE_DR_SV8 = 'Apporteurs[DRSV8]';
export const CLEF_PRODUIT_SV8_DEFAUT = 'SV8_PRODUITDefaut';
export const CLEF_ZONE_VITICOLE_DEFAUT = 'ZONE_VITICOLEDefaut';
export const CLEF_RENDEMENT_PREVISIONNEL = 'SV8_Rendement_prévisionnel';

export const MESSAGE_FAMILLE_INVALIDE = 'La famille doit être compris entre 0 et 50 caractéres';
export const MESSAGE_CLEF_INVALIDE = 'La clé doit être compris entre 0 et 50 caractéres';

const longueurInvalide = (texte: string): boolean => texte.length === 0 || texte.length > 50;

/**
 * [COM-R3] SI Taille(sFamille) = 0 OU Taille(sFamille) > 50 → « La famille doit être compris entre 0 et 50 caractéres »
 * [COM-R4] SI Taille(sClef) = 0 OU Taille(sClef) > 50 → « La clé doit être compris entre 0 et 50 caractéres »
 * [COM-R5] SI PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)
 *          → « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide »
 * `estDefini` : réponse d'Est_Parametre_Valide (SYS_PARAMS_DEFINITIONS), reçue du port « paramètres ».
 */
export function verifierParametreLisible(famille: string, clef: string, estDefini: boolean): void {
  if (longueurInvalide(famille)) throw new BusinessError('invalid', MESSAGE_FAMILLE_INVALIDE);
  if (longueurInvalide(clef)) throw new BusinessError('invalid', MESSAGE_CLEF_INVALIDE);
  if (!estDefini) throw new BusinessError('invalid', `Le paramètre ${famille} ${clef} n'est pas défini comme un paramètre valide`);
}

/**
 * Valeur lue affectée à un entier (« nIDSV8_PRODUIT_Defaut est un entier sur 8 octets = Parametre_Lit(…) ») :
 * une valeur absente ou non numérique vaut 0 (déduction : conversion implicite de WLanguage d'une chaîne vide).
 */
export function valeurEntiereDuParametre(valeur: string | undefined): number {
  const nombre = Number((valeur ?? '').trim() || '0');
  return Number.isFinite(nombre) ? Math.trunc(nombre) : 0;
}
