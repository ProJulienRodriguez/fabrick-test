import { Repository } from '../../../../core/persistence/repository';
import type { Transporteurs } from '../../domain/transporteurs';

/** Port de persistance des lignes de TRANSPORTEURS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class TransporteursRepository extends Repository<Transporteurs> {}
