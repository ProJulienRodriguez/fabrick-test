import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Composant_Parametres.Parametre_Lit(sFamille, sClef) avec bSilencieuxSiParamNonDefini = Faux (valeur par
 * défaut), contrôles avant lecture (docs/specs/fen_operation_achat.md l. 111-113). La valeur elle-même est lue
 * par le port « paramètres » du socle (DEC-13).
 */

export const FAMILLE_OPTIONS = 'Dossier[Options]';
export const CLEF_DEPOT_DRM = 'DRMDEPOTAAAAMM';
export const FAMILLE_PREFERENCES = 'Dossier[Préférences]';
export const CLEF_DATE_MANQUANT = 'DateManquant';

const longueurInvalide = (t: string): boolean => t.length === 0 || t.length > 50;

/**
 * [COM-R3] SI Taille(sFamille) = 0 OU Taille(sFamille) > 50 → « La famille doit être compris entre 0 et 50 caractéres »
 * [COM-R4] SI Taille(sClef) = 0 OU Taille(sClef) > 50 → « La clé doit être compris entre 0 et 50 caractéres »
 * [COM-R5] SI PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini)
 *          → « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide »
 */
export function verifierParametreLisible(famille: string, clef: string, estDefini: boolean): void {
  if (longueurInvalide(famille)) throw new BusinessError('invalid', 'La famille doit être compris entre 0 et 50 caractéres');
  if (longueurInvalide(clef)) throw new BusinessError('invalid', 'La clé doit être compris entre 0 et 50 caractéres');
  if (!estDefini) throw new BusinessError('invalid', `Le paramètre ${famille} ${clef} n'est pas défini comme un paramètre valide`);
}
