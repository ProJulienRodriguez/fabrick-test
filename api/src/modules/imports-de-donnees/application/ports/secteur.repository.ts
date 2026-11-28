import { Repository } from '../../../../core/persistence/repository';
import type { Secteur } from '../../domain/secteur';

/** Port de persistance des lignes de SECTEUR : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SecteurRepository extends Repository<Secteur> {}
