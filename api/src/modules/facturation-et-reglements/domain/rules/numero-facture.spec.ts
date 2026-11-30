import { numeroDejaUtilise, numeroFacture, prefixeParCampagne } from './numero-facture';

describe('Genere_Num_Facture', () => {
  it('sans préfixe : compteur sur 9 chiffres (« 09d »)', () => {
    expect(numeroFacture('42', 2025, false)).toBe('000000042');
  });

  it('avec le paramètre Prefixe_Fact à 1 : deux derniers chiffres de la campagne puis compteur sur 7 chiffres (« 07d »)', () => {
    expect(numeroFacture('42', 2025, true)).toBe('250000042');
  });

  it('Parametre_Lit(…) = 1 : seule la valeur 1 active le préfixe', () => {
    expect(prefixeParCampagne('1')).toBe(true);
    expect(prefixeParCampagne(' 1 ')).toBe(true);
    expect(prefixeParCampagne('0')).toBe(false);
    expect(prefixeParCampagne('')).toBe(false);
    expect(prefixeParCampagne(undefined)).toBe(false);
  });

  it('Genere_Num_Compteur : un numéro déjà contenu dans un NUM_FACTURE existant (LIKE) est écarté', () => {
    expect(numeroDejaUtilise('000000042', ['000000041', '000000042'])).toBe(true);
    expect(numeroDejaUtilise('000000043', ['000000041', '000000042'])).toBe(false);
  });
});
