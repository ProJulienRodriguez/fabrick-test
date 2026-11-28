import { Repository } from '../../../../core/persistence/repository';
import type { JournalDeBord } from '../../domain/journal-de-bord';

/** Port de persistance des lignes de JOURNAL_DE_BORD : implémenté par l'infrastructure, injecté dans le service. */
export abstract class JournalDeBordRepository extends Repository<JournalDeBord> {}
