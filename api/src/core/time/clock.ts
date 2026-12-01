/*
 * Temps injecté : le domaine et l'application ne lisent jamais l'horloge eux-mêmes (règle
 * « domaine-sans-date » du harnais) ; ils reçoivent un ClockPort, remplacé par une horloge fixe
 * dans les tests.
 */
export abstract class ClockPort {
  abstract now(): Date;
}

/** Horloge du système : la production. */
export class SystemClock extends ClockPort {
  now(): Date {
    return new Date();
  }
}

/** Horloge arrêtée sur un instant : doublure des tests. */
export class FixedClock extends ClockPort {
  constructor(private readonly instant: Date) {
    super();
  }

  now(): Date {
    return new Date(this.instant.getTime());
  }
}

/** Horloge de recette : part de `depart` au lancement, puis avance au rythme de la référence. */
export class HorlogeDecalee extends ClockPort {
  private readonly ecart: number;

  constructor(
    depart: Date,
    private readonly reference: ClockPort = new SystemClock(),
  ) {
    super();
    this.ecart = depart.getTime() - reference.now().getTime();
  }

  now(): Date {
    return new Date(this.reference.now().getTime() + this.ecart);
  }
}

const DATE_SEULE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Date de recette lue : AAAA-MM-JJ (minuit, heure locale du serveur) ou date ISO 8601 complète. */
export function lireDateRecette(texte: string): Date {
  const jour = DATE_SEULE.exec(texte);
  const date = jour ? new Date(Number(jour[1]), Number(jour[2]) - 1, Number(jour[3])) : new Date(texte);
  if (Number.isNaN(date.getTime())) throw new Error(`Date de recette illisible (RECETTE_DATE) : ${texte}`);
  return date;
}

/** Horloge du socle : décalée sur la date de recette si elle est réglée (RECETTE_DATE), sinon celle du système. */
export function horlogeDuSocle(dateRecette: string | undefined, reference: ClockPort = new SystemClock()): ClockPort {
  return dateRecette ? new HorlogeDecalee(lireDateRecette(dateRecette), reference) : reference;
}
