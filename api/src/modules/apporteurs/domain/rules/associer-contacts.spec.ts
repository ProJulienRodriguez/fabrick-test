import { contactsAAssocier } from './associer-contacts';

describe('Association de contacts à un apporteur (Fiche_APPORTEURS.Ajouter_Selection_P1_3)', () => {
  it('Ajouter_Selection_P1_3 : un contact déjà associé à l’apporteur n’est pas ajouté une seconde fois', () => {
    expect(contactsAAssocier([1, 2], [2, 3])).toEqual([3]);
  });

  it('Ajouter_Selection_P1_3 : les contacts sont ajoutés dans l’ordre choisi, sans doublon dans la même demande', () => {
    expect(contactsAAssocier([], ['5', 4, 5])).toEqual([5, 4]);
  });

  it('Ajouter_Selection_P1_3 : si tous les contacts sont déjà associés, rien n’est ajouté', () => {
    expect(contactsAAssocier(['1'], [1])).toEqual([]);
  });
});
