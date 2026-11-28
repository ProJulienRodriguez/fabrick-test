import { Repository } from '../../../../core/persistence/repository';
import type { EtatFragrimerDetail } from '../../domain/etat-fragrimer-detail';

/** Port de persistance des lignes de ETAT_FRAGRIMER_DETAIL : implémenté par l'infrastructure, injecté dans le service. */
export abstract class EtatFragrimerDetailRepository extends Repository<EtatFragrimerDetail> {}
