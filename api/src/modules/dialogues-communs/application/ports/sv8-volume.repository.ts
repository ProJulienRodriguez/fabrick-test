import { Repository } from '../../../../core/persistence/repository';
import type { Sv8Volume } from '../../domain/sv8-volume';

/** Port de persistance des lignes de SV8_VOLUME : implémenté par l'infrastructure, injecté dans le service. */
export abstract class Sv8VolumeRepository extends Repository<Sv8Volume> {}
