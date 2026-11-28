import { Repository } from '../../../../core/persistence/repository';
import type { PrefacturesLignes } from '../../domain/prefactures-lignes';

/** Port de persistance des lignes de PREFACTURES_LIGNES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class PrefacturesLignesRepository extends Repository<PrefacturesLignes> {}
