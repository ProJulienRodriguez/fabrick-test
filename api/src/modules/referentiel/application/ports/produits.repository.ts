import { Repository } from '../../../../core/persistence/repository';
import type { Produits } from '../../domain/produits';

/** Port de persistance des lignes de PRODUITS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ProduitsRepository extends Repository<Produits> {}
