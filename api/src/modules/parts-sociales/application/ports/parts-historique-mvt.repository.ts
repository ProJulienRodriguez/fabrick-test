import { Repository } from '../../../../core/persistence/repository';
import type { PartsHistoriqueMvt } from '../../domain/parts-historique-mvt';

/** Port de persistance des lignes de PARTS_HISTORIQUE_MVT : implémenté par l'infrastructure, injecté dans le service. */
export abstract class PartsHistoriqueMvtRepository extends Repository<PartsHistoriqueMvt> {}
