import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { JournalDeBord } from '../../domain/journal-de-bord';
import type { JournalDeBordRepository } from '../../application/ports/journal-de-bord.repository';

/** Adaptateur PostgreSQL : table JOURNAL_DE_BORD de database/schema.sql. */
export class PgJournalDeBordRepository extends PgRepository<JournalDeBord> implements JournalDeBordRepository {
  constructor() {
    super({
      table: "JOURNAL_DE_BORD",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDJOURNAL_DE_BORD: colonne("IDJOURNAL_DE_BORD"),
        NumAction: colonne("NumAction"),
        DateHeureLocale: colonne("DateHeureLocale"),
        DateHeureServeur: colonne("DateHeureServeur"),
        Libelle_Action: colonne("Libelle_Action"),
        Etape: colonne("Etape"),
        Divers1: colonne("Divers1"),
        Divers2: colonne("Divers2"),
        CheminAssocie: colonne("CheminAssocie"),
        Commentaire: colonne("Commentaire"),
        Utilisateur: colonne("Utilisateur"),
        NomMachine: colonne("NomMachine"),
        Version: colonne("Version"),
      },
      key: { property: "IDJOURNAL_DE_BORD", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryJournalDeBordRepository extends InMemoryRepository<JournalDeBord> implements JournalDeBordRepository {
  constructor() {
    super("IDJOURNAL_DE_BORD");
  }
}
