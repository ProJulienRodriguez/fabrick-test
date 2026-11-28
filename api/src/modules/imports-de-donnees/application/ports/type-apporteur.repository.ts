import { Repository } from '../../../../core/persistence/repository';
import type { TypeApporteur } from '../../domain/type-apporteur';

/** Port de persistance des lignes de TYPE_APPORTEUR : implémenté par l'infrastructure, injecté dans le service. */
export abstract class TypeApporteurRepository extends Repository<TypeApporteur> {}
