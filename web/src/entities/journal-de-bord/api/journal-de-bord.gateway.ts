import { token } from '../../../shared/di';
import type { JournalDeBord } from '../model/journal-de-bord';

/** Port d'accès aux lignes de JOURNAL_DE_BORD : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface JournalDeBordGateway {
  list(): Promise<JournalDeBord[]>;
  create(input: Record<string, unknown>): Promise<JournalDeBord>;
  update(id: string, input: Record<string, unknown>): Promise<JournalDeBord>;
  remove(id: string): Promise<void>;
}

export const journalDeBordGateway = token<JournalDeBordGateway>("journal-de-bord");
