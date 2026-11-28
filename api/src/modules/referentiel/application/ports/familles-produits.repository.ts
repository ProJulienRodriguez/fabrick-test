import { Repository } from '../../../../core/persistence/repository';
import type { FamillesProduits } from '../../domain/familles-produits';

/** Port de persistance des lignes de FAMILLES_PRODUITS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class FamillesProduitsRepository extends Repository<FamillesProduits> {}
