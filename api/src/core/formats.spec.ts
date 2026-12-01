import { construireMessage, dateVersChaine, heureVersChaine } from './formats';

describe('mise en forme des messages de l’origine', () => {
  const instant = new Date(2026, 2, 5, 8, 5, 9);

  it('remplace %1, %2… par les valeurs dans l’ordre', () => {
    expect(construireMessage('RIB = %1 Calculée = %2', '12', '34')).toBe('RIB = 12 Calculée = 34');
    expect(construireMessage('%2 puis %1', 'a', 7)).toBe('7 puis a');
  });

  it('garde un paramètre sans valeur et un modèle sans paramètre tels quels', () => {
    expect(construireMessage('Valeur : %1 et %3', 'x')).toBe('Valeur : x et %3');
    expect(construireMessage('Aucun paramètre')).toBe('Aucun paramètre');
  });

  it('met une date en forme selon un masque WinDev', () => {
    expect(dateVersChaine(instant, 'JJ/MM/AAAA')).toBe('05/03/2026');
    expect(dateVersChaine(instant, 'AAAAMMJJ')).toBe('20260305');
    expect(dateVersChaine(instant, 'JJ-MM-AA')).toBe('05-03-26');
  });

  it('met une heure en forme selon un masque WinDev', () => {
    expect(heureVersChaine(instant, 'HH:MM:SS')).toBe('08:05:09');
    expect(heureVersChaine(instant, 'HHhMM')).toBe('08h05');
  });
});
