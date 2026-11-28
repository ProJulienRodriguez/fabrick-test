import { Repository } from '../../../../core/persistence/repository';
import type { LienInternet } from '../../domain/lien-internet';

/** Port de persistance des lignes de LIEN_INTERNET : implémenté par l'infrastructure, injecté dans le service. */
export abstract class LienInternetRepository extends Repository<LienInternet> {}
