import { Repository } from '../../../../core/persistence/repository';
import type { PrefacturesEntetes } from '../../domain/prefactures-entetes';

/** Port de persistance des lignes de PREFACTURES_ENTETES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class PrefacturesEntetesRepository extends Repository<PrefacturesEntetes> {}
