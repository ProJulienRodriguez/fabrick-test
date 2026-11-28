import { Repository } from '../../../../core/persistence/repository';
import type { Fournisseurs } from '../../domain/fournisseurs';

/** Port de persistance des lignes de FOURNISSEURS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class FournisseursRepository extends Repository<Fournisseurs> {}
