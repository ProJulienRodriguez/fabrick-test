import { Repository } from '../../../../core/persistence/repository';
import type { PrefacturesTvaDetail } from '../../domain/prefactures-tva-detail';

/** Port de persistance des lignes de PREFACTURES_TVA_DETAIL : implémenté par l'infrastructure, injecté dans le service. */
export abstract class PrefacturesTvaDetailRepository extends Repository<PrefacturesTvaDetail> {}
