import { Repository } from '../../../../core/persistence/repository';
import type { Clients } from '../../domain/clients';

/** Port de persistance des lignes de CLIENTS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ClientsRepository extends Repository<Clients> {}
