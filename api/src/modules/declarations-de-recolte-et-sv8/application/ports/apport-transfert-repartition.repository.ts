import { Repository } from '../../../../core/persistence/repository';
import type { ApportTransfertRepartition } from '../../domain/apport-transfert-repartition';

/** Port de persistance des lignes de APPORT_TRANSFERT_REPARTITION : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ApportTransfertRepartitionRepository extends Repository<ApportTransfertRepartition> {}
