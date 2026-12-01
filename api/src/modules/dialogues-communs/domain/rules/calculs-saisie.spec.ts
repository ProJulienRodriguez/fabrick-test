import { alcoolALivrer, montantCollecte, poidsEstime, rendementHlHa, tauxDeLaLigne } from './calculs-saisie';

describe('calculs des grilles de saisie en masse', () => {
  it('ZI_COLLECTE : MONTANT = Arrondi(ALCOOL * TARIF, 2)', () => {
    expect(montantCollecte('12.345', '3.1')).toBe('38.270000');
    expect(montantCollecte(null, '3.1')).toBe('0.000000');
  });

  it('ZI_DR_SV8 : ALCLIV = Arrondi(VOLUME * TAUX, 2) quand le taux n’est pas nul', () => {
    expect(alcoolALivrer('100', '0.125', '9')).toBe('12.500000');
  });

  it('ZI_DR_SV8 : sans taux, l’alcool à livrer saisi est gardé', () => {
    expect(alcoolALivrer('100', '0', '9')).toBe('9');
  });

  it('ZI_DR_SV8.MAJ_TAUX_SV8 : taux de la zone et du produit, 0 s’il est absent, inchangé sans zone ou sans produit', () => {
    expect(tauxDeLaLigne(100, 100, '0.12', '0.5')).toBe('0.12');
    expect(tauxDeLaLigne(100, 100, undefined, '0.5')).toBe(0);
    expect(tauxDeLaLigne(0, 100, '0.12', '0.5')).toBe('0.5');
  });

  it('ZI_DR_SV8 : rendement hl/ha (Division) et poids estimé (Arrondi sans décimale)', () => {
    expect(rendementHlHa('120', '1.5')).toBe('80.000000');
    expect(rendementHlHa('120', '0')).toBe('0.000000');
    expect(poidsEstime('12.34', 130)).toBe('1604.000000');
  });
});
