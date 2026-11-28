import { Repository } from '../../../../core/persistence/repository';
import type { OperationsEntetesSupprimees } from '../../domain/operations-entetes-supprimees';

/** Port de persistance des lignes de OPERATIONS_ENTETES_SUPPRIMEES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class OperationsEntetesSupprimeesRepository extends Repository<OperationsEntetesSupprimees> {}
