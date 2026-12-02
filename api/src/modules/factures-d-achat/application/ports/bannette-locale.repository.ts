import { Repository } from '../../../../core/persistence/repository';
import type { BannetteLocale } from '../../domain/compte-facturation';

/** Port de persistance des lignes de DF_BANNETTE : implémenté par l'infrastructure, injecté dans les services. */
export abstract class BannetteLocaleRepository extends Repository<BannetteLocale> {}
