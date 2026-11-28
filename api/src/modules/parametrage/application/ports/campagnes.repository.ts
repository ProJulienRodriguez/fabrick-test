import { Repository } from '../../../../core/persistence/repository';
import type { Campagnes } from '../../domain/campagnes';

/** Port de persistance des lignes de CAMPAGNES : implémenté par l'infrastructure, injecté dans le service. */
export abstract class CampagnesRepository extends Repository<Campagnes> {}
