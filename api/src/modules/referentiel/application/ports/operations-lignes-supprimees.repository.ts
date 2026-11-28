import { Repository } from '../../../../core/persistence/repository';
import type { OperationsLignesSupprimees } from '../../domain/operations-lignes-supprimees';

/** Port de persistance des lignes de OPERATIONS_LIGNES_SUPPRIMEES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class OperationsLignesSupprimeesRepository extends Repository<OperationsLignesSupprimees> {}
