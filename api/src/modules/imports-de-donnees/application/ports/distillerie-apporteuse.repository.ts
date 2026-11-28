import { Repository } from '../../../../core/persistence/repository';
import type { DistillerieApporteuse } from '../../domain/distillerie-apporteuse';

/** Port de persistance des lignes de DISTILLERIE_APPORTEUSE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class DistillerieApporteuseRepository extends Repository<DistillerieApporteuse> {}
