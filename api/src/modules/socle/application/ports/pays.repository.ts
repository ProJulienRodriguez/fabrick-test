import { Repository } from '../../../../core/persistence/repository';
import type { Pays } from '../../domain/pays';

/** Port de persistance des lignes de PAYS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class PaysRepository extends Repository<Pays> {}
