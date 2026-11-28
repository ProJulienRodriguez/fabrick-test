import { Repository } from '../../../../core/persistence/repository';
import type { Apports } from '../../domain/apports';

/** Port de persistance des lignes de APPORTS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ApportsRepository extends Repository<Apports> {}
