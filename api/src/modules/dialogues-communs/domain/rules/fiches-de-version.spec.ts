import { estNomDeFicheDeVersion, fichesDeVersionTriees } from './fiches-de-version';

describe('Fiches de version logiciel (FEN_HISTOVERSION.ChargeFICFVL)', () => {
  it('admet le masque FVL*.pdf, sans casse', () => {
    expect(estNomDeFicheDeVersion('FVL-essai-1.pdf')).toBe(true);
    expect(estNomDeFicheDeVersion('fvl-essai-2.PDF')).toBe(true);
    expect(estNomDeFicheDeVersion('FVL.pdf')).toBe(true);
  });

  it('refuse un autre nom ou une autre extension', () => {
    expect(estNomDeFicheDeVersion('notice-essai.pdf')).toBe(false);
    expect(estNomDeFicheDeVersion('FVL-essai.txt')).toBe(false);
    expect(estNomDeFicheDeVersion('FVL-essai.pdf.exe')).toBe(false);
    expect(estNomDeFicheDeVersion('')).toBe(false);
  });

  it('refuse tout séparateur de chemin ou remontée', () => {
    expect(estNomDeFicheDeVersion('../FVL-essai.pdf')).toBe(false);
    expect(estNomDeFicheDeVersion('FVL..pdf')).toBe(false);
    expect(estNomDeFicheDeVersion('sous/FVL-essai.pdf')).toBe(false);
    expect(estNomDeFicheDeVersion('FVL-essai\\x.pdf')).toBe(false);
    expect(estNomDeFicheDeVersion('FVL-essai\0.pdf')).toBe(false);
  });

  it('ListeTrie(listefvl, faux) : fiches admises en ordre décroissant, sans modifier la liste reçue', () => {
    const noms = ['FVL-essai-1.pdf', 'autre.pdf', 'FVL-essai-3.pdf', 'FVL-essai-2.pdf'];
    expect(fichesDeVersionTriees(noms)).toEqual(['FVL-essai-3.pdf', 'FVL-essai-2.pdf', 'FVL-essai-1.pdf']);
    expect(noms[0]).toBe('FVL-essai-1.pdf');
  });
});
