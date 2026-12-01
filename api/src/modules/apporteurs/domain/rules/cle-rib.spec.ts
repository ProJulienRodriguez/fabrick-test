import { calculerCleRib } from './cle-rib';

// Valeurs fictives (code banque 99999 inexistant) : clé = 97 - ((89 × banque + 15 × guichet + 3 × compte) modulo 97).
describe('Clé R.I.B. (Fiche_CCCAVET4.Controle_Fiche_Local, contrôle du rib)', () => {
  it('Contrôle du rib : la clé calculée d’un R.I.B. numérique est 97 moins le reste modulo 97', () => {
    expect(calculerCleRib('99999', '00001', '00000000001')).toBe('15');
    expect(calculerCleRib('99999', '00002', '00000000002')).toBe('94');
  });

  it('Contrôle du rib : une lettre majuscule du compte vaut son chiffre (A = 1, … Z = 9)', () => {
    expect(calculerCleRib('99999', '00001', '0000000000A')).toBe('15');
    expect(calculerCleRib('99999', '00001', '0000000000J')).toBe('15');
  });

  it('Contrôle du rib : une minuscule ou une ponctuation vaut 0', () => {
    expect(calculerCleRib('99999', '00001', '0000000000a')).toBe('18');
    expect(calculerCleRib('99999', '00001', '0000000000-')).toBe('18');
  });

  it('Contrôle du rib : les espaces de bord des rubriques sont retirés avant la complétion', () => {
    expect(calculerCleRib(' 99999 ', '00001', '00000000001 ')).toBe('15');
  });

  it('Contrôle du rib : un code banque vide décale les chiffres comme à l’origine (SansEspace sur la chaîne complète)', () => {
    expect(calculerCleRib('', '00001', '00000000001')).toBe('29');
  });
});
