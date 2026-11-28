import { Repository } from '../../../../core/persistence/repository';
import type { SysChampsComplementsValeurs } from '../../domain/sys-champs-complements-valeurs';

/** Port de persistance des lignes de SYS_CHAMPS_COMPLEMENTS_VALEURS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SysChampsComplementsValeursRepository extends Repository<SysChampsComplementsValeurs> {}
