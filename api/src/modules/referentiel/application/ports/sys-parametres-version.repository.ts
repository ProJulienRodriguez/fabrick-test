import { Repository } from '../../../../core/persistence/repository';
import type { SysParametresVersion } from '../../domain/sys-parametres-version';

/** Port de persistance des lignes de SYS_Parametres_Version : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SysParametresVersionRepository extends Repository<SysParametresVersion> {}
