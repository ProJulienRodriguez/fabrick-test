import { champInterrupteur, champLiaison, interrupteurVersBooleen, liaisonVersBase } from './conversions';

describe('liaisonVersBase', () => {
  it.each([0, '0', '', null])('traduit le lien « aucun » %p en NULL', (valeur) => {
    expect(liaisonVersBase(valeur)).toBeNull();
  });

  it('garde un identifiant renseigné et une rubrique non fournie', () => {
    expect(liaisonVersBase(12)).toBe(12);
    expect(liaisonVersBase('A12')).toBe('A12');
    expect(liaisonVersBase(undefined)).toBeUndefined();
  });

  it('champLiaison applique la même conversion à la saisie', () => {
    expect(champLiaison.parse(0)).toBeNull();
    expect(champLiaison.parse(7)).toBe(7);
    expect(champLiaison.safeParse(true).success).toBe(false);
  });
});

describe('interrupteurVersBooleen', () => {
  it.each([
    [true, true],
    [1, true],
    ['1', true],
    ['true', true],
    [false, false],
    [0, false],
    ['0', false],
    ['false', false],
  ] as const)('convertit %p en %p', (valeur, attendu) => {
    expect(interrupteurVersBooleen(valeur)).toBe(attendu);
    expect(champInterrupteur.parse(valeur)).toBe(attendu);
  });

  it('garde null et refuse une autre valeur', () => {
    expect(champInterrupteur.parse(null)).toBeNull();
    expect(champInterrupteur.safeParse('oui').success).toBe(false);
    expect(champInterrupteur.safeParse(2).success).toBe(false);
  });
});
