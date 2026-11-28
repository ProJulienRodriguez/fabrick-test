import { Repository } from '../../../../core/persistence/repository';
import type { OperationsLignes } from '../../domain/operations-lignes';

/** Port de persistance des lignes de OPERATIONS_LIGNES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class OperationsLignesRepository extends Repository<OperationsLignes> {}
