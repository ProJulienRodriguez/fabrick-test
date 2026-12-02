import { Repository } from '../../../../core/persistence/repository';
import type { CompteFacturation } from '../../domain/compte-facturation';

/** Port de persistance des lignes de DF_COMPTE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class CompteFacturationRepository extends Repository<CompteFacturation> {}
