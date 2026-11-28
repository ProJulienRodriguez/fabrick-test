import { Repository } from '../../../../core/persistence/repository';
import type { PartsTypes } from '../../domain/parts-types';

/** Port de persistance des lignes de PARTS_TYPES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class PartsTypesRepository extends Repository<PartsTypes> {}
