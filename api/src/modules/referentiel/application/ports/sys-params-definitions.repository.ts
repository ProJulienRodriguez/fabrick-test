import { Repository } from '../../../../core/persistence/repository';
import type { SysParamsDefinitions } from '../../domain/sys-params-definitions';

/** Port de persistance des lignes de SYS_PARAMS_DEFINITIONS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SysParamsDefinitionsRepository extends Repository<SysParamsDefinitions> {}
