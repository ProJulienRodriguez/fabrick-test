import { Repository } from '../../../../core/persistence/repository';
import type { Apporteurs } from '../../domain/apporteurs';

/** Port de persistance des lignes de APPORTEURS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ApporteursRepository extends Repository<Apporteurs> {}
