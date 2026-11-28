import { Repository } from '../../../../core/persistence/repository';
import type { VitiCommunes } from '../../domain/viti-communes';

/** Port de persistance des lignes de VITI_COMMUNES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class VitiCommunesRepository extends Repository<VitiCommunes> {}
