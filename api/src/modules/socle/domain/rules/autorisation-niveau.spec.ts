import { BusinessError } from '../../../../core/errors/business-error';
import {
  CODE_AUTORISATION_REQUISE,
  exigerMotDePasse,
  motsDePasseTemporaires,
  niveauParMotDePasseTemporaire,
  verifierNiveauAccorde,
} from './autorisation-niveau';

describe('Demande d’autorisation par niveau', () => {
  it('[COM-R6] refuse un niveau non accordé avec le message d’origine', () => {
    expect(() => verifierNiveauAccorde(0, 3)).toThrow(new BusinessError('invalid', 'Accès protégé niveau 3 refusé.'));
  });

  it('[COM-R6] refuse un niveau accordé supérieur au niveau demandé et accepte un niveau inférieur ou égal', () => {
    expect(() => verifierNiveauAccorde(4, 3)).toThrow('Accès protégé niveau 3 refusé.');
    expect(() => verifierNiveauAccorde(3, 3)).not.toThrow();
    expect(() => verifierNiveauAccorde(1, 3)).not.toThrow();
  });

  it('[COM-R6] un mot de passe vide ne donne aucun refus : la question d’origine revient à l’interface', () => {
    let erreur: BusinessError | undefined;
    try {
      exigerMotDePasse('   ', 'Saisissez le mot de passe pour confirmer la fin de la campagne : 2025');
    } catch (e) {
      erreur = e as BusinessError;
    }
    expect(erreur?.code).toBe(CODE_AUTORISATION_REQUISE);
    expect(erreur?.message).toBe('Mot de passe :\nSaisissez le mot de passe pour confirmer la fin de la campagne : 2025');
  });

  it('[COM-R6] calcule les mots de passe temporaires sur la date du serveur (06/10/2025)', () => {
    const date = new Date(2025, 9, 6);
    // 06102025 / 1006 = 6065,6312… ; 06102025 / 7654 = 797,233…
    expect(motsDePasseTemporaires(date)).toEqual({ niveau2: '6065', niveau3: '797' });
    expect(niveauParMotDePasseTemporaire('6065', date)).toBe(2);
    expect(niveauParMotDePasseTemporaire('797', date)).toBe(3);
    expect(niveauParMotDePasseTemporaire('1234', date)).toBe(0);
  });
});
