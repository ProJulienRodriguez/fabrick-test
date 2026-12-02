import { VerrouEnMemoire, type VerrouPort } from '../../../core/persistence/verrou';
import { VerrouEnregistrementPort } from '../application/ports/verrou-enregistrement.port';

/** Blocage d'enregistrement par le verrou nommé du cœur, sous le nom « <TABLE>:<id> ». */
export class VerrouEnregistrementParVerrouNomme extends VerrouEnregistrementPort {
  constructor(protected readonly verrou: VerrouPort) {
    super();
  }

  bloquer(table: string, id: string): Promise<boolean> {
    return this.verrou.prendre(`${table}:${id}`);
  }

  debloquer(table: string, id: string): Promise<void> {
    return this.verrou.liberer(`${table}:${id}`);
  }
}

/** Doublure des tests : verrous tenus en mémoire ; `verrou` permet de simuler un autre poste. */
export class VerrouEnregistrementEnMemoire extends VerrouEnregistrementParVerrouNomme {
  constructor(readonly verrou: VerrouEnMemoire = new VerrouEnMemoire()) {
    super(verrou);
  }
}
