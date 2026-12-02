import { exigerConfirmation } from '../../../../core/confirmation';

/*
 * Confirmation des écrans d'import (RAD_VALIDE de chaque écran) : à l'origine, « Valider » pose la question ;
 * « Annuler » (réponse 2, ou ouinon <> Oui) arrête le traitement sans rien écrire (RETOUR). Dans la cible, le
 * serveur refuse l'import (409 « confirmation_requise », message = la question d'origine, mécanisme commun
 * core/confirmation.ts) tant que l'appelant n'a pas confirmé.
 */

/** [IMP-R6] Importation des contacts.RAD_VALIDE : SI Dialogue(…) = 2 → RETOUR. */
export const QUESTION_IMPORT_CONTACTS = "Confirmez-vous l'importation du fichier contact ?";

/** [IMP-R30] Importation des apporteurs.RAD_VALIDE : SI Dialogue(…) = 2 → RETOUR. */
export const QUESTION_IMPORT_APPORTEURS = "Confirmez-vous l'importation du fichier apporteur ?";

/** [IMP-R42] Importation des données de Violes.RAD_VALIDE : SI Dialogue(…) = 2 → RETOUR. */
export const QUESTION_IMPORT_VIOLES = "Confirmez-vous l'importation des fichiers de Violes ?";

/** [IMP-R34] Importation des collectes.RAD_VALIDE : SI Dialogue(…) = 2 → RETOUR. */
export const QUESTION_IMPORT_COLLECTES = "Confirmez-vous l'importation des collectes ?";

/** [IMP-R52] Importation des apports.RAD_VALIDE : SI ouinon(…) <> Oui → RETOUR. */
export const QUESTION_IMPORT_APPORTS = "Valider l'import des tickets valides?";

/** Refuse l'import (ConfirmationRequise, 409, message = `question`) tant que `confirme` est faux. */
export function confirmerImport(confirme: boolean, question: string): void {
  exigerConfirmation(confirme, question);
}
