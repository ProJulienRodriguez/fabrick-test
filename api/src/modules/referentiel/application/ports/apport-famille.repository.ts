import { Repository } from '../../../../core/persistence/repository';
import type { ApportFamille } from '../../domain/apport-famille';

/** Port de persistance des lignes de APPORT_FAMILLE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ApportFamilleRepository extends Repository<ApportFamille> {}
