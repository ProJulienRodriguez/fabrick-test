import { Repository } from '../../../../core/persistence/repository';
import type { SitesDistilleries } from '../../domain/sites-distilleries';

/** Port de persistance des lignes de SITES_DISTILLERIES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SitesDistilleriesRepository extends Repository<SitesDistilleries> {}
