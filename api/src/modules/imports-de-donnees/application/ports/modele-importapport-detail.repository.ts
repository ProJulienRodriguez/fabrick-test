import { Repository } from '../../../../core/persistence/repository';
import type { ModeleImportapportDetail } from '../../domain/modele-importapport-detail';

/** Port de persistance des lignes de MODELE_IMPORTAPPORT_DETAIL : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ModeleImportapportDetailRepository extends Repository<ModeleImportapportDetail> {}
