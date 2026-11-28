import { Repository } from '../../../../core/persistence/repository';
import type { EtatFragrimerEntete } from '../../domain/etat-fragrimer-entete';

/** Port de persistance des lignes de ETAT_FRAGRIMER_ENTETE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class EtatFragrimerEnteteRepository extends Repository<EtatFragrimerEntete> {}
