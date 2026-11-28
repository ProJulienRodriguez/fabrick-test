import { Repository } from '../../../../core/persistence/repository';
import type { TypeAlcool } from '../../domain/type-alcool';

/** Port de persistance des lignes de TYPE_ALCOOL : implémenté par l'infrastructure, injecté dans le service. */
export abstract class TypeAlcoolRepository extends Repository<TypeAlcool> {}
