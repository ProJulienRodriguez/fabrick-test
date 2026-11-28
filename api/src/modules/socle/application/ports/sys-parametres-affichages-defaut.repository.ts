import { Repository } from '../../../../core/persistence/repository';
import type { SysParametresAffichagesDefaut } from '../../domain/sys-parametres-affichages-defaut';

/** Port de persistance des lignes de SYS_Parametres_Affichages_Defaut : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SysParametresAffichagesDefautRepository extends Repository<SysParametresAffichagesDefaut> {}
