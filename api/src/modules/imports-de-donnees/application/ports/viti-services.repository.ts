import { Repository } from '../../../../core/persistence/repository';
import type { VitiServices } from '../../domain/viti-services';

/** Port de persistance des lignes de VITI_SERVICES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class VitiServicesRepository extends Repository<VitiServices> {}
