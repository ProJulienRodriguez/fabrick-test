import { Repository } from '../../../../core/persistence/repository';
import type { ApportTransfert } from '../../domain/apport-transfert';

/** Port de persistance des lignes de APPORT_TRANSFERT : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ApportTransfertRepository extends Repository<ApportTransfert> {}
