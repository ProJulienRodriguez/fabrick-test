import { Repository } from '../../../../core/persistence/repository';
import type { Sv8Produit } from '../../domain/sv8-produit';

/** Port de persistance des lignes de SV8_PRODUIT : implémenté par l'infrastructure, injecté dans le service. */
export abstract class Sv8ProduitRepository extends Repository<Sv8Produit> {}
