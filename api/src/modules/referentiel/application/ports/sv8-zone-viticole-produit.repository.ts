import { Repository } from '../../../../core/persistence/repository';
import type { Sv8ZoneViticoleProduit } from '../../domain/sv8-zone-viticole-produit';

/** Port de persistance des lignes de SV8_ZONE_VITICOLE_PRODUIT : implémenté par l'infrastructure, injecté dans le service. */
export abstract class Sv8ZoneViticoleProduitRepository extends Repository<Sv8ZoneViticoleProduit> {}
