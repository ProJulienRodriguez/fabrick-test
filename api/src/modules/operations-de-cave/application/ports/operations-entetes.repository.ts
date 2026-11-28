import { Repository } from '../../../../core/persistence/repository';
import type { OperationsEntetes } from '../../domain/operations-entetes';

/** Port de persistance des lignes de OPERATIONS_ENTETES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class OperationsEntetesRepository extends Repository<OperationsEntetes> {}
