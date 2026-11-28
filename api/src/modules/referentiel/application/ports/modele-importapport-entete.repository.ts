import { Repository } from '../../../../core/persistence/repository';
import type { ModeleImportapportEntete } from '../../domain/modele-importapport-entete';

/** Port de persistance des lignes de MODELE_IMPORTAPPORT_ENTETE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ModeleImportapportEnteteRepository extends Repository<ModeleImportapportEntete> {}
