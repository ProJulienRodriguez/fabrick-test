import { Repository } from '../../../../core/persistence/repository';
import type { ProduitsPaiement } from '../../domain/produits-paiement';

/** Port de persistance des lignes de PRODUITS_PAIEMENT : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ProduitsPaiementRepository extends Repository<ProduitsPaiement> {}
