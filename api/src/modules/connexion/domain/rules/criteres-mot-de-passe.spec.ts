import { BusinessError } from '../../../../core/errors/business-error';
import { evaluerCriteres, exigerCriteres, MESSAGE_CRITERES_NON_RESPECTES, respecteCriteres } from './criteres-mot-de-passe';

describe('Critères du mot de passe (VérificationCritères)', () => {
  it('[CON-R5] accepte 12 caractères avec une majuscule et une minuscule (borne incluse)', () => {
    expect(respecteCriteres('Abcdefghijkl')).toBe(true);
  });

  it('[CON-R5] refuse 11 caractères', () => {
    expect(evaluerCriteres('Abcdefghijk')).toEqual({ majuscule: true, minuscule: true, tailleMinimale: false });
    expect(respecteCriteres('Abcdefghijk')).toBe(false);
  });

  it('[CON-R5] refuse un mot de passe sans majuscule', () => {
    expect(evaluerCriteres('abcdefghijkl').majuscule).toBe(false);
  });

  it('[CON-R5] refuse un mot de passe sans minuscule', () => {
    expect(evaluerCriteres('ABCDEFGHIJKL').minuscule).toBe(false);
  });

  it('[CON-R5] lève une erreur de saisie avec le message de la cible', () => {
    expect(() => exigerCriteres('court')).toThrow(new BusinessError('invalid', MESSAGE_CRITERES_NON_RESPECTES));
  });
});
