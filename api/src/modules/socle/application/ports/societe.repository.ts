import { Repository } from '../../../../core/persistence/repository';
import type { Societe } from '../../domain/societe';

/** Port de persistance des lignes de SOCIETE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SocieteRepository extends Repository<Societe> {}
