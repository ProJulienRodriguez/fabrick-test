import { http } from '../../../shared/api';
import type { JournalDeBord } from '../model/journal-de-bord';
import type { JournalDeBordGateway } from '../api/journal-de-bord.gateway';

/** Adaptateur HTTP du port : ressource /journal_de_bord de l'API. */
export const journalDeBordHttp: JournalDeBordGateway = {
  list: () => http.get<JournalDeBord[]>("/journal_de_bord"),
  create: (input) => http.post<JournalDeBord>("/journal_de_bord", input),
  update: (id, input) => http.put<JournalDeBord>(`/journal_de_bord/${encodeURIComponent(id)}`, input),
  remove: (id) => http.remove(`/journal_de_bord/${encodeURIComponent(id)}`),
};
