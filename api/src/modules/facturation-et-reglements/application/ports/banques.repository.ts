import { Repository } from '../../../../core/persistence/repository';
import type { Banques } from '../../domain/banques';

/** Port de persistance des lignes de BANQUES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class BanquesRepository extends Repository<Banques> {}
