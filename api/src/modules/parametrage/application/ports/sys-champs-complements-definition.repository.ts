import { Repository } from '../../../../core/persistence/repository';
import type { SysChampsComplementsDefinition } from '../../domain/sys-champs-complements-definition';

/** Port de persistance des lignes de SYS_CHAMPS_COMPLEMENTS_DEFINITION : implémenté par l'infrastructure, injecté dans le service. */
export abstract class SysChampsComplementsDefinitionRepository extends Repository<SysChampsComplementsDefinition> {}
