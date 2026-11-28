import { Repository } from '../../../../core/persistence/repository';
import type { Cuves } from '../../domain/cuves';

/** Port de persistance des lignes de CUVES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class CuvesRepository extends Repository<Cuves> {}
