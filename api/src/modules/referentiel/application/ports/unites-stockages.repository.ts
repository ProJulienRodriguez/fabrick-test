import { Repository } from '../../../../core/persistence/repository';
import type { UnitesStockages } from '../../domain/unites-stockages';

/** Port de persistance des lignes de UNITES_STOCKAGES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class UnitesStockagesRepository extends Repository<UnitesStockages> {}
