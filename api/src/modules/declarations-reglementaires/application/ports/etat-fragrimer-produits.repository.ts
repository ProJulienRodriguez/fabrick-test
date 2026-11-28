import { Repository } from '../../../../core/persistence/repository';
import type { EtatFragrimerProduits } from '../../domain/etat-fragrimer-produits';

/** Port de persistance des lignes de ETAT_FRAGRIMER_PRODUITS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class EtatFragrimerProduitsRepository extends Repository<EtatFragrimerProduits> {}
