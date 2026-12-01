import { BusinessError } from '../../../../core/errors/business-error';
import { MESSAGE_CRITERES_NON_RESPECTES } from './criteres-mot-de-passe';
import {
  exigerConnexionReussie,
  exigerMotDePassePremiereIdentification,
  MESSAGE_ERREUR_AUTHENTIFICATION,
  MESSAGE_ERREUR_DE_CONNEXION,
  MESSAGE_IDENTIFIANTS_INCORRECTS,
} from './connexion';

describe('Se connecter (BTN_Connexion.Clic)', () => {
  it('[CON-R5] première identification : refuse un mot de passe qui ne respecte pas les critères', () => {
    expect(() => exigerMotDePassePremiereIdentification(true, 'court')).toThrow(new BusinessError('invalid', MESSAGE_CRITERES_NON_RESPECTES));
  });

  it('[CON-R5] première identification : accepte un mot de passe conforme', () => {
    expect(() => exigerMotDePassePremiereIdentification(true, 'Abcdefghijkl')).not.toThrow();
  });

  it('[CON-R5] hors première identification, les critères ne sont pas contrôlés', () => {
    expect(() => exigerMotDePassePremiereIdentification(false, 'court')).not.toThrow();
  });

  it('connexion réussie : aucun refus', () => {
    expect(() => exigerConnexionReussie('ok')).not.toThrow();
  });

  it('[CON-R8] gpwErreur : refuse avec le message de la cible', () => {
    expect(() => exigerConnexionReussie('erreur')).toThrow(new BusinessError('invalid', MESSAGE_ERREUR_AUTHENTIFICATION));
  });

  it('[CON-R9] utilisateur inconnu ou mot de passe invalide : même message', () => {
    expect(() => exigerConnexionReussie('utilisateur_inconnu')).toThrow(new BusinessError('invalid', MESSAGE_IDENTIFIANTS_INCORRECTS));
    expect(() => exigerConnexionReussie('mot_de_passe_invalide')).toThrow(new BusinessError('invalid', MESSAGE_IDENTIFIANTS_INCORRECTS));
  });

  it('[CON-R10] autre code : « Erreur de connexion »', () => {
    expect(() => exigerConnexionReussie('autre')).toThrow(new BusinessError('invalid', 'Erreur de connexion'));
    expect(MESSAGE_ERREUR_DE_CONNEXION).toBe('Erreur de connexion');
  });
});
