import { Repository } from '../../../../core/persistence/repository';
import type { AlcoolObtenu } from '../../domain/alcool-obtenu';

/** Port de persistance des lignes de ALCOOL_OBTENU : implémenté par l'infrastructure, injecté dans le service. */
export abstract class AlcoolObtenuRepository extends Repository<AlcoolObtenu> {}
