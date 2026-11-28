import { Repository } from '../../../../core/persistence/repository';
import type { Contacts } from '../../domain/contacts';

/** Port de persistance des lignes de CONTACTS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ContactsRepository extends Repository<Contacts> {}
