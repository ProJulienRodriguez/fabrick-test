import { Repository } from '../../../../core/persistence/repository';
import type { PartsCodemvt } from '../../domain/parts-codemvt';

/** Port de persistance des lignes de PARTS_CODEMVT : implémenté par l'infrastructure, injecté dans le service. */
export abstract class PartsCodemvtRepository extends Repository<PartsCodemvt> {}
