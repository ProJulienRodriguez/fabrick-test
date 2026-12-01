import { BusinessError } from '../../../../core/errors/business-error';
import { etatExpiration, exigerMotDePasseNonExpire, MESSAGE_MOT_DE_PASSE_EXPIRE } from './expiration-mot-de-passe';

describe('Expiration du mot de passe (Controle_Validite_Expiration_MotPasse)', () => {
  it('[CON-R15] le jour de la date butoir, le mot de passe n’est pas expiré (comparaison stricte)', () => {
    // 2025-01-01 + 4 semaines = 2025-01-29.
    expect(etatExpiration('2025-01-01', 4, '2025-01-29')).toEqual({ expire: false, joursRestants: 0 });
  });

  it('[CON-R15] le lendemain de la date butoir, le mot de passe est expiré', () => {
    expect(etatExpiration('2025-01-01', 4, '2025-01-30')).toEqual({ expire: true, joursRestants: null });
  });

  it('[CON-R15] annonce les jours restants à 100 jours (borne incluse), pas à 101', () => {
    // 2025-01-01 + 52 semaines = 2025-12-31.
    expect(etatExpiration('2025-01-01', 52, '2025-09-22').joursRestants).toBe(100);
    expect(etatExpiration('2025-01-01', 52, '2025-09-21').joursRestants).toBeNull();
  });

  it('[CON-R15] sans ligne d’historique, tout est ok', () => {
    expect(etatExpiration(undefined, 4, '2030-01-01')).toEqual({ expire: false, joursRestants: null });
  });

  it('[CON-R15] sans durée réglée, la règle n’est pas évaluée', () => {
    expect(etatExpiration('2000-01-01', undefined, '2030-01-01')).toEqual({ expire: false, joursRestants: null });
  });

  it('[CON-R15] refuse un mot de passe expiré avec le message d’origine', () => {
    expect(() => exigerMotDePasseNonExpire({ expire: true, joursRestants: null })).toThrow(
      new BusinessError('invalid', 'Votre mot de passe à expiré.\nChangez votre mot de passe.'),
    );
    expect(() => exigerMotDePasseNonExpire({ expire: false, joursRestants: 3 })).not.toThrow();
    expect(MESSAGE_MOT_DE_PASSE_EXPIRE).toContain('Changez votre mot de passe.');
  });
});
