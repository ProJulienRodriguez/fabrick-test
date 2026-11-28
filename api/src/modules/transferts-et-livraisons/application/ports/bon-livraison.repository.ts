import { Repository } from '../../../../core/persistence/repository';
import type { BonLivraison } from '../../domain/bon-livraison';

/** Port de persistance des lignes de BON_LIVRAISON : implémenté par l'infrastructure, injecté dans le service. */
export abstract class BonLivraisonRepository extends Repository<BonLivraison> {}
