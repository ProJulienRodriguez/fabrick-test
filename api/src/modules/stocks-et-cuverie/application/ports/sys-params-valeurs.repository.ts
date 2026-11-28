import { Repository } from '../../../../core/persistence/repository';
import type { SysParamsValeurs } from '../../domain/sys-params-valeurs';

/** Port de persistance des lignes de SYS_PARAMS_VALEURS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SysParamsValeursRepository extends Repository<SysParamsValeurs> {}
