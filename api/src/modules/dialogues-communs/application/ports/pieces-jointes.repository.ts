import { Repository } from '../../../../core/persistence/repository';
import type { PiecesJointes } from '../../domain/pieces-jointes';

/** Port de persistance des lignes de Pieces_Jointes : implémenté par l'infrastructure, injecté dans le service. */
export abstract class PiecesJointesRepository extends Repository<PiecesJointes> {}
