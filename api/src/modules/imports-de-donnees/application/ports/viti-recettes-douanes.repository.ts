import { Repository } from '../../../../core/persistence/repository';
import type { VitiRecettesDouanes } from '../../domain/viti-recettes-douanes';

/** Port de persistance des lignes de VITI_RECETTES_DOUANES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class VitiRecettesDouanesRepository extends Repository<VitiRecettesDouanes> {}
