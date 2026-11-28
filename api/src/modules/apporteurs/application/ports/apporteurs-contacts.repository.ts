import { Repository } from '../../../../core/persistence/repository';
import type { ApporteursContacts } from '../../domain/apporteurs-contacts';

/** Port de persistance des lignes de APPORTEURS_CONTACTS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ApporteursContactsRepository extends Repository<ApporteursContacts> {}
