import { Repository } from '../../../../core/persistence/repository';
import type { PartsLibelleMvt } from '../../domain/parts-libelle-mvt';

/** Port de persistance des lignes de PARTS_LIBELLE_MVT : implémenté par l'infrastructure, injecté dans le service. */
export abstract class PartsLibelleMvtRepository extends Repository<PartsLibelleMvt> {}
