import { Repository } from '../../../../core/persistence/repository';
import type { EmailEditon } from '../../domain/email-editon';

/** Port de persistance des lignes de EMAIL_EDITON : implémenté par l'infrastructure, injecté dans le service. */
export abstract class EmailEditonRepository extends Repository<EmailEditon> {}
