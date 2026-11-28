import { Repository } from '../../../../core/persistence/repository';
import type { SousEntrepositaires } from '../../domain/sous-entrepositaires';

/** Port de persistance des lignes de SOUS_ENTREPOSITAIRES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SousEntrepositairesRepository extends Repository<SousEntrepositaires> {}
