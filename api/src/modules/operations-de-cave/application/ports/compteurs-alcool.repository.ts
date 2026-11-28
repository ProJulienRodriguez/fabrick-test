import { Repository } from '../../../../core/persistence/repository';
import type { CompteursAlcool } from '../../domain/compteurs-alcool';

/** Port de persistance des lignes de COMPTEURS_ALCOOL : implémenté par l'infrastructure, injecté dans le service. */
export abstract class CompteursAlcoolRepository extends Repository<CompteursAlcool> {}
