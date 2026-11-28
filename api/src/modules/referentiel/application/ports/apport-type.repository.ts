import { Repository } from '../../../../core/persistence/repository';
import type { ApportType } from '../../domain/apport-type';

/** Port de persistance des lignes de APPORT_TYPE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ApportTypeRepository extends Repository<ApportType> {}
