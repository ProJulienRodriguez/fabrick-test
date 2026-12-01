import { dateMouvement, dateVersChaineEnLettres, dateVersChaineJJMMAAAA } from './dates-parts';

describe('Dates des mouvements de parts', () => {
  it('lit une date saisie ou une date WinDev (avec ou sans heure)', () => {
    expect(dateMouvement('2025-09-30')).toBe('2025-09-30');
    expect(dateMouvement('2025-09-30T00:00:00.000Z')).toBe('2025-09-30');
    expect(dateMouvement('20250930')).toBe('2025-09-30');
    expect(dateMouvement('20250930143000')).toBe('2025-09-30');
  });

  it('refuse une date vide ou impossible', () => {
    expect(dateMouvement('')).toBeUndefined();
    expect(dateMouvement('2025-02-30')).toBeUndefined();
    expect(dateMouvement('2024-02-29')).toBe('2024-02-29');
  });

  it('met en forme comme DateVersChaîne (JJ/MM/AAAA et Jjjj JJ Mmmm AAAA)', () => {
    expect(dateVersChaineJJMMAAAA('2025-09-30')).toBe('30/09/2025');
    expect(dateVersChaineEnLettres('2025-09-30')).toBe('Mardi 30 Septembre 2025');
    expect(dateVersChaineEnLettres('2026-01-04')).toBe('Dimanche 04 Janvier 2026');
  });
});
