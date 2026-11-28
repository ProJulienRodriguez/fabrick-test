import { Repository } from '../../../../core/persistence/repository';
import type { SysCompteurJDB } from '../../domain/sys-compteurjdb';

/** Port de persistance des lignes de SYS_CompteurJDB : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SysCompteurJDBRepository extends Repository<SysCompteurJDB> {}
