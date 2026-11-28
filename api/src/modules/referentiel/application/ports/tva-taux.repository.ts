import { Repository } from '../../../../core/persistence/repository';
import type { TvaTaux } from '../../domain/tva-taux';

/** Port de persistance des lignes de TVA_TAUX : implémenté par l'infrastructure, injecté dans le service. */
export abstract class TvaTauxRepository extends Repository<TvaTaux> {}
