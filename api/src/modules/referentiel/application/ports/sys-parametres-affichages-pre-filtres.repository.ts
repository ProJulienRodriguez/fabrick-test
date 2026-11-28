import { Repository } from '../../../../core/persistence/repository';
import type { SysParametresAffichagesPreFiltres } from '../../domain/sys-parametres-affichages-pre-filtres';

/** Port de persistance des lignes de SYS_PARAMETRES_AFFICHAGES_PRE_FILTRES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SysParametresAffichagesPreFiltresRepository extends Repository<SysParametresAffichagesPreFiltres> {}
