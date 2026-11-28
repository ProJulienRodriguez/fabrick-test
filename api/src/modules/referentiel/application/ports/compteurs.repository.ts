import { Repository } from '../../../../core/persistence/repository';
import type { Compteurs } from '../../domain/compteurs';

/** Port de persistance des lignes de COMPTEURS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class CompteursRepository extends Repository<Compteurs> {}
