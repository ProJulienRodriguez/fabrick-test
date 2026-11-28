import { Repository } from '../../../../core/persistence/repository';
import type { NomenclatureCee } from '../../domain/nomenclature-cee';

/** Port de persistance des lignes de NOMENCLATURE_CEE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class NomenclatureCeeRepository extends Repository<NomenclatureCee> {}
