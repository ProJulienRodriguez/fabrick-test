import { Repository } from '../../../../core/persistence/repository';
import type { Courtiers } from '../../domain/courtiers';

/** Port de persistance des lignes de COURTIERS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class CourtiersRepository extends Repository<Courtiers> {}
