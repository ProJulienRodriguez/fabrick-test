import { Repository } from '../../../../core/persistence/repository';
import type { TexteCourrier } from '../../domain/texte-courrier';

/** Port de persistance des lignes de TEXTE_COURRIER : implémenté par l'infrastructure, injecté dans le service. */
export abstract class TexteCourrierRepository extends Repository<TexteCourrier> {}
