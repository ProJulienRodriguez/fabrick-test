import { BusinessError } from '../../../../core/errors/business-error';
import { texteDuChamp } from './texte-wlangage';

/*
 * Préparation d'un E-Mail (Préparation d'un E-Mail) : contrôle avant Ecrit_EmailEdition.
 * Source : docs/origine/fen_redactionemail.md, procédures ControleSaisie (l. 280-307) et Valider (l. 110-123).
 */

/** Question d'origine (Dialogue de ControleSaisie), mot pour mot. */
export const MESSAGE_TABULATIONS =
  "Il y a des tabulation dans l'objet et/ou le corps de l'e-mail. Voulez vous remplacer les tabulations :";

/** Caractère tabulation (constante TAB du langage d'origine). */
const TAB = '\t';

/**
 * [COU-R6] Préparation d'un E-Mail › Valider : si position(sTempCorps, tab) > 0 _OU_ Position(sTempCorps, TAB),
 * ControleSaisie renvoie Faux et Valider s'arrête (retour) sans rien écrire, quel que soit le choix du Dialogue
 * (remplacer par un espace, par 5 espaces, ou ne rien faire) : la saisie revient à l'utilisateur.
 * Seul le corps est examiné à l'origine (sTempCorps), pas l'objet, bien que la question cite les deux.
 */
export function verifierCorpsSansTabulation(corps: unknown): void {
  if (texteDuChamp(corps).includes(TAB)) throw new BusinessError('invalid', MESSAGE_TABULATIONS);
}
