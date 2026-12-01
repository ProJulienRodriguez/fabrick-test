import { CODE_CONFIRMATION_REQUISE } from '../../../../core/confirmation';
import {
  exigerConfirmationDissocierContact,
  exigerConfirmationSupprimerIban,
  exigerConfirmationSupprimerSousEntrepositaire,
} from './confirmations-suppression';

function erreurDe(action: () => void): unknown {
  try {
    action();
  } catch (erreur) {
    return erreur;
  }
  return undefined;
}

describe('Questions OuiNon avant suppression', () => {
  it('[APP2-R39] sans réponse Oui, « Dissocier ce contact de l’apporteur ? » est posée (409) ; avec Oui, rien n’est refusé', () => {
    expect(erreurDe(() => exigerConfirmationDissocierContact(false))).toMatchObject({
      category: 'conflict',
      code: CODE_CONFIRMATION_REQUISE,
      message: "Dissocier ce contact de l'apporteur ?",
    });
    expect(() => exigerConfirmationDissocierContact(true)).not.toThrow();
  });

  it('[APP2-R41] sans réponse Oui, « Supprimer cet IBAN ? » est posée (409) ; avec Oui, rien n’est refusé', () => {
    expect(erreurDe(() => exigerConfirmationSupprimerIban(false))).toMatchObject({
      category: 'conflict',
      code: CODE_CONFIRMATION_REQUISE,
      message: 'Supprimer cet IBAN ?',
    });
    expect(() => exigerConfirmationSupprimerIban(true)).not.toThrow();
  });

  it('[APP2-R50] sans réponse Oui, « Supprimer ce sous entrepositaire ? » est posée (409) ; avec Oui, rien n’est refusé', () => {
    expect(erreurDe(() => exigerConfirmationSupprimerSousEntrepositaire(false))).toMatchObject({
      category: 'conflict',
      code: CODE_CONFIRMATION_REQUISE,
      message: 'Supprimer ce sous entrepositaire ?',
    });
    expect(() => exigerConfirmationSupprimerSousEntrepositaire(true)).not.toThrow();
  });
});
