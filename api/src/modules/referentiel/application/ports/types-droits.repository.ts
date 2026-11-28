import { Repository } from '../../../../core/persistence/repository';
import type { TypesDroits } from '../../domain/types-droits';

/** Port de persistance des lignes de TYPES_DROITS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class TypesDroitsRepository extends Repository<TypesDroits> {}
