/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { JournalDeBord } from './model/journal-de-bord';
export { journalDeBordGateway, type JournalDeBordGateway } from './api/journal-de-bord.gateway';
