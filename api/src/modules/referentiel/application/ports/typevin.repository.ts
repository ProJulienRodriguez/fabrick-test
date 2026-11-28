import { Repository } from '../../../../core/persistence/repository';
import type { Typevin } from '../../domain/typevin';

/** Port de persistance des lignes de TYPEVIN : implémenté par l'infrastructure, injecté dans le service. */
export abstract class TypevinRepository extends Repository<Typevin> {}
