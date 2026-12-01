import { BusinessError } from '../../../../core/errors/business-error';
import { difference, estNul, produitArrondi, quotient, somme, versEchelle } from './decimal';

describe('calcul décimal (NUMERIC(24,6), DEC-33)', () => {
  it('lit indifféremment un nombre et une chaîne de la base', () => {
    expect(versEchelle('12.500000')).toBe(12_500_000n);
    expect(versEchelle(12.5)).toBe(12_500_000n);
    expect(versEchelle(null)).toBe(0n);
  });

  it('refuse une valeur illisible avec une erreur de saisie', () => {
    expect(() => versEchelle('douze')).toThrow(BusinessError);
  });

  it('arrondit un produit au plus proche, la moitié s’éloignant de zéro (Arrondi)', () => {
    expect(produitArrondi('1.005', '1', 2)).toBe('1.010000');
    expect(produitArrondi('-1.005', '1', 2)).toBe('-1.010000');
    expect(produitArrondi('10', '0.333333', 2)).toBe('3.330000');
    expect(produitArrondi('12.4', '100', 0)).toBe('1240.000000');
  });

  it('calcule sommes et différences exactes', () => {
    expect(somme(['0.1', '0.2', null])).toBe('0.300000');
    expect(difference('10', '2.5')).toBe('7.500000');
    expect(estNul('0.000000')).toBe(true);
  });

  it('rend 0 pour une division par zéro (Division)', () => {
    expect(quotient('100', '0')).toBe('0.000000');
    expect(quotient('100', '8')).toBe('12.500000');
  });
});
