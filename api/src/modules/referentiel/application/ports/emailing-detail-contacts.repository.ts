import { Repository } from '../../../../core/persistence/repository';
import type { EmailingDetailContacts } from '../../domain/emailing-detail-contacts';

/** Port de persistance des lignes de EMAILING_DETAIL_CONTACTS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class EmailingDetailContactsRepository extends Repository<EmailingDetailContacts> {}
