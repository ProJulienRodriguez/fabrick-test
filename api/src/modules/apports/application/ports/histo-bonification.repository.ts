import { Repository } from '../../../../core/persistence/repository';
import type { HistoBonification } from '../../domain/histo-bonification';

/** Port de persistance des lignes de HISTO_BONIFICATION : implémenté par l'infrastructure, injecté dans le service. */
export abstract class HistoBonificationRepository extends Repository<HistoBonification> {}
