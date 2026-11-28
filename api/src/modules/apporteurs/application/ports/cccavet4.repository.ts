import { Repository } from '../../../../core/persistence/repository';
import type { Cccavet4 } from '../../domain/cccavet4';

/** Port de persistance des lignes de CCCAVET4 : implémenté par l'infrastructure, injecté dans le service. */
export abstract class Cccavet4Repository extends Repository<Cccavet4> {}
