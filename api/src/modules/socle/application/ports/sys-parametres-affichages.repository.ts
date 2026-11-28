import { Repository } from '../../../../core/persistence/repository';
import type { SysParametresAffichages } from '../../domain/sys-parametres-affichages';

/** Port de persistance des lignes de SYS_Parametres_Affichages : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SysParametresAffichagesRepository extends Repository<SysParametresAffichages> {}
