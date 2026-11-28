/*
 * Temps injecté : le domaine et l'application ne lisent jamais l'horloge eux-mêmes (règle
 * « domaine-sans-date » du harnais) ; ils reçoivent un ClockPort, remplacé par une horloge fixe
 * dans les tests.
 */
export abstract class ClockPort {
  abstract now(): Date;
}

export class SystemClock extends ClockPort {
  now(): Date {
    return new Date();
  }
}
