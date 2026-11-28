import { Repository } from '../../../../core/persistence/repository';
import type { FamillesProduitsDouanes } from '../../domain/familles-produits-douanes';

/** Port de persistance des lignes de FAMILLES_PRODUITS_DOUANES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class FamillesProduitsDouanesRepository extends Repository<FamillesProduitsDouanes> {}
