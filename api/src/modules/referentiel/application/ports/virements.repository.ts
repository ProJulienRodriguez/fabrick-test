import { Repository } from '../../../../core/persistence/repository';
import type { Virements } from '../../domain/virements';

/** Port de persistance des lignes de VIREMENTS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class VirementsRepository extends Repository<Virements> {}
