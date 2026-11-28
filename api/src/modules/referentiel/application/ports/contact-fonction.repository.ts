import { Repository } from '../../../../core/persistence/repository';
import type { ContactFonction } from '../../domain/contact-fonction';

/** Port de persistance des lignes de CONTACT_FONCTION : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ContactFonctionRepository extends Repository<ContactFonction> {}
