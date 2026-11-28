import { Repository } from '../../../../core/persistence/repository';
import type { FacturesEntetes } from '../../domain/factures-entetes';

/** Port de persistance des lignes de FACTURES_ENTETES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class FacturesEntetesRepository extends Repository<FacturesEntetes> {}
