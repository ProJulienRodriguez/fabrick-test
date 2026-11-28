import { Repository } from '../../../../core/persistence/repository';
import type { Messageseditions } from '../../domain/messageseditions';

/** Port de persistance des lignes de MESSAGESEDITIONS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class MessageseditionsRepository extends Repository<Messageseditions> {}
