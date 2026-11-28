import { Repository } from '../../../../core/persistence/repository';
import type { ProduitsDouanes } from '../../domain/produits-douanes';

/** Port de persistance des lignes de PRODUITS_DOUANES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ProduitsDouanesRepository extends Repository<ProduitsDouanes> {}
