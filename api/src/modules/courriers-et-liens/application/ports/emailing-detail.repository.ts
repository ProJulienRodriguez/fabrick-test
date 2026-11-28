import { Repository } from '../../../../core/persistence/repository';
import type { EmailingDetail } from '../../domain/emailing-detail';

/** Port de persistance des lignes de EMAILING_DETAIL : implémenté par l'infrastructure, injecté dans le service. */
export abstract class EmailingDetailRepository extends Repository<EmailingDetail> {}
