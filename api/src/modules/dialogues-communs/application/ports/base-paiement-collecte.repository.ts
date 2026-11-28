import { Repository } from '../../../../core/persistence/repository';
import type { BasePaiementCollecte } from '../../domain/base-paiement-collecte';

/** Port de persistance des lignes de BASE_PAIEMENT_COLLECTE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class BasePaiementCollecteRepository extends Repository<BasePaiementCollecte> {}
