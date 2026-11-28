import { Repository } from '../../../../core/persistence/repository';
import type { Depots } from '../../domain/depots';

/** Port de persistance des lignes de DEPOTS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class DepotsRepository extends Repository<Depots> {}
