import { Repository } from '../../../../core/persistence/repository';
import type { EtatFragrimerApports } from '../../domain/etat-fragrimer-apports';

/** Port de persistance des lignes de ETAT_FRAGRIMER_APPORTS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class EtatFragrimerApportsRepository extends Repository<EtatFragrimerApports> {}
