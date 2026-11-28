import { Repository } from '../../../../core/persistence/repository';
import type { Contrat } from '../../domain/contrat';

/** Port de persistance des lignes de CONTRAT : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ContratRepository extends Repository<Contrat> {}
