import { Repository } from '../../../../core/persistence/repository';
import type { RacineComptable } from '../../domain/racine-comptable';

/** Port de persistance des lignes de RACINE_COMPTABLE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class RacineComptableRepository extends Repository<RacineComptable> {}
