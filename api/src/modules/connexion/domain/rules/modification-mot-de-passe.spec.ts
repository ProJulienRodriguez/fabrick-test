import { BusinessError } from '../../../../core/errors/business-error';
import { MESSAGE_CRITERES_NON_RESPECTES } from './criteres-mot-de-passe';
import {
  exigerAncienMotDePasseVerifie,
  exigerModificationReussie,
  exigerMotDePasseNonReutilise,
  exigerNouveauDifferentDeLAncien,
  exigerNouveauMotDePasseValide,
  MESSAGE_ANCIEN_INCORRECT,
  MESSAGE_MODIFICATION_ECHOUEE,
  MESSAGE_NOUVEAU_EGAL_ANCIEN,
} from './modification-mot-de-passe';

describe('Enregistrer le mot de passe (BTN_ModifMotPasse.Clic)', () => {
  it('contrôle n° 1 : refuse un nouveau mot de passe hors critères', () => {
    expect(() => exigerNouveauMotDePasseValide('abc')).toThrow(new BusinessError('invalid', MESSAGE_CRITERES_NON_RESPECTES));
    expect(() => exigerNouveauMotDePasseValide('Abcdefghijkl')).not.toThrow();
  });

  it('contrôle n° 2 : refuse un nouveau mot de passe égal à l’ancien', () => {
    expect(() => exigerNouveauDifferentDeLAncien('Abcdefghijkl', 'Abcdefghijkl')).toThrow(new BusinessError('invalid', MESSAGE_NOUVEAU_EGAL_ANCIEN));
    expect(() => exigerNouveauDifferentDeLAncien('Abcdefghijkl', 'Abcdefghijkm')).not.toThrow();
  });

  it('contrôle n° 3 : refuse un ancien mot de passe non vérifié', () => {
    expect(() => exigerAncienMotDePasseVerifie(false)).toThrow(new BusinessError('invalid', MESSAGE_ANCIEN_INCORRECT));
    expect(() => exigerAncienMotDePasseVerifie(true)).not.toThrow();
  });

  it('contrôle n° 4 : refuse un des trois derniers mots de passe avec le message d’origine', () => {
    for (const correspondances of [[true, false, false], [false, true, false], [false, false, true]]) {
      expect(() => exigerMotDePasseNonReutilise(correspondances)).toThrow(
        new BusinessError('invalid', 'Le mot de passe saisi est égal à un des trois derniers mots de passe utilisé.'),
      );
    }
    expect(() => exigerMotDePasseNonReutilise([false, false, false])).not.toThrow();
    expect(() => exigerMotDePasseNonReutilise([])).not.toThrow();
  });

  it('contrôle n° 5 : refuse une modification du compte échouée', () => {
    expect(() => exigerModificationReussie(false)).toThrow(new BusinessError('invalid', MESSAGE_MODIFICATION_ECHOUEE));
    expect(() => exigerModificationReussie(true)).not.toThrow();
  });
});
