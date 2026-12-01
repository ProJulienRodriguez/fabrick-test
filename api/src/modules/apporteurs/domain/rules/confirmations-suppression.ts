import { exigerConfirmation } from '../../../../core/confirmation';

/*
 * Questions OuiNon posées avant une suppression : tant que l'utilisateur n'a pas répondu Oui, rien
 * n'est supprimé (RETOUR à l'origine). Le serveur répond 409 confirmation_requise avec la question.
 */

// [APP2-R39] Fiche Apporteur › Enlever / Supprimer (Fiche Apporteur.Supprimer_Selection_P1_3) :
// si OuiNon("Dissocier ce contact de l'apporteur ?") <> Oui → RETOUR.
export const QUESTION_DISSOCIER_CONTACT = "Dissocier ce contact de l'apporteur ?";

// [APP2-R41] Fiche Apporteur › Enlever / Supprimer (Fiche Apporteur.Supprimer_Selection_P1_7) :
// si OuiNon("Supprimer cet IBAN ?") <> Oui → RETOUR.
export const QUESTION_SUPPRIMER_IBAN = 'Supprimer cet IBAN ?';

// [APP2-R50] Fiche site apporteur › Enlever (Fiche site apporteur.Supprimer_Selection) :
// si OuiNon("Supprimer ce sous entrepositaire ?") <> Oui → RETOUR.
export const QUESTION_SUPPRIMER_SOUS_ENTREPOSITAIRE = 'Supprimer ce sous entrepositaire ?';

/** [APP2-R39] Dissociation d'un contact de l'apporteur (suppression d'une ligne APPORTEURS_CONTACTS). */
export function exigerConfirmationDissocierContact(confirme: boolean): void {
  exigerConfirmation(confirme, QUESTION_DISSOCIER_CONTACT);
}

/** [APP2-R41] Suppression d'un IBAN (ligne CCCAVET4). */
export function exigerConfirmationSupprimerIban(confirme: boolean): void {
  exigerConfirmation(confirme, QUESTION_SUPPRIMER_IBAN);
}

/** [APP2-R50] Suppression d'un sous-entrepositaire (ligne SOUS_ENTREPOSITAIRES). */
export function exigerConfirmationSupprimerSousEntrepositaire(confirme: boolean): void {
  exigerConfirmation(confirme, QUESTION_SUPPRIMER_SOUS_ENTREPOSITAIRE);
}
