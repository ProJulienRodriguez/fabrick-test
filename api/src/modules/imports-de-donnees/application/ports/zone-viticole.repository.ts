import { Repository } from '../../../../core/persistence/repository';
import type { ZoneViticole } from '../../domain/zone-viticole';

/** Port de persistance des lignes de ZONE_VITICOLE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ZoneViticoleRepository extends Repository<ZoneViticole> {}
