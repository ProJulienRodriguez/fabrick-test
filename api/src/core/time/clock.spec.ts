import { ClockPort, FixedClock, horlogeDuSocle, HorlogeDecalee, lireDateRecette, SystemClock } from './clock';

class HorlogeManuelle extends ClockPort {
  constructor(public instant: number) {
    super();
  }

  now(): Date {
    return new Date(this.instant);
  }
}

describe('horloges du socle', () => {
  it('FixedClock rend toujours le même instant, sans partager l’objet', () => {
    const horloge = new FixedClock(new Date(2025, 9, 6, 10, 0));
    const lue = horloge.now();
    lue.setFullYear(2000);
    expect(horloge.now().getFullYear()).toBe(2025);
  });

  it('HorlogeDecalee part de la date de recette et avance avec la référence', () => {
    const reference = new HorlogeManuelle(Date.UTC(2026, 10, 28, 9, 0));
    const horloge = new HorlogeDecalee(new Date(2025, 9, 6), reference);
    expect(horloge.now().getTime()).toBe(new Date(2025, 9, 6).getTime());
    reference.instant += 60_000;
    expect(horloge.now().getTime()).toBe(new Date(2025, 9, 6, 0, 1).getTime());
  });

  it('lit une date seule à minuit, heure locale, et refuse une date illisible', () => {
    expect(lireDateRecette('2025-10-06')).toEqual(new Date(2025, 9, 6));
    expect(lireDateRecette('2025-10-06T08:30:00Z').toISOString()).toBe('2025-10-06T08:30:00.000Z');
    expect(() => lireDateRecette('06/10/2025x')).toThrow('Date de recette illisible');
  });

  it('horlogeDuSocle : système sans réglage, décalée avec RECETTE_DATE', () => {
    const systeme = new SystemClock();
    expect(horlogeDuSocle(undefined, systeme)).toBe(systeme);
    const recette = horlogeDuSocle('2025-10-06', new HorlogeManuelle(0));
    expect(recette.now()).toEqual(new Date(2025, 9, 6));
  });
});
