import { Repository } from '../../../../core/persistence/repository';
import type { Zcodespostaux } from '../../domain/zcodespostaux';

/** Port de persistance des lignes de ZCODESPOSTAUX : implémenté par l'infrastructure, injecté dans le service. */
export abstract class ZcodespostauxRepository extends Repository<Zcodespostaux> {}
