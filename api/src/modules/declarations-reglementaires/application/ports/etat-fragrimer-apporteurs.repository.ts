import { Repository } from '../../../../core/persistence/repository';
import type { EtatFragrimerApporteurs } from '../../domain/etat-fragrimer-apporteurs';

/** Port de persistance des lignes de ETAT_FRAGRIMER_APPORTEURS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class EtatFragrimerApporteursRepository extends Repository<EtatFragrimerApporteurs> {}
