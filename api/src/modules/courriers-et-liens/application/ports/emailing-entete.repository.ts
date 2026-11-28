import { Repository } from '../../../../core/persistence/repository';
import type { EmailingEntete } from '../../domain/emailing-entete';

/** Port de persistance des lignes de EMAILING_ENTETE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class EmailingEnteteRepository extends Repository<EmailingEntete> {}
