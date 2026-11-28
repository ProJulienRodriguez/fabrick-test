import { Repository } from '../../../../core/persistence/repository';
import type { ModeReglement } from '../../domain/mode-reglement';

/** Port de persistance des lignes de MODE_REGLEMENT : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ModeReglementRepository extends Repository<ModeReglement> {}
