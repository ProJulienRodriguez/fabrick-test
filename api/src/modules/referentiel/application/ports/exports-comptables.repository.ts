import { Repository } from '../../../../core/persistence/repository';
import type { ExportsComptables } from '../../domain/exports-comptables';

/** Port de persistance des lignes de EXPORTS_COMPTABLES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ExportsComptablesRepository extends Repository<ExportsComptables> {}
