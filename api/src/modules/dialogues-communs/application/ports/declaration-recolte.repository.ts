import { Repository } from '../../../../core/persistence/repository';
import type { DeclarationRecolte } from '../../domain/declaration-recolte';

/** Port de persistance des lignes de DECLARATION_RECOLTE : implémenté par l'infrastructure, injecté dans le service. */
export abstract class DeclarationRecolteRepository extends Repository<DeclarationRecolte> {}
