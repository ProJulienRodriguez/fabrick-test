import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Messageseditions } from '../../domain/messageseditions';
import type { MessageseditionsRepository } from '../../application/ports/messageseditions.repository';

/** Adaptateur PostgreSQL : table MESSAGESEDITIONS de database/schema.sql. */
export class PgMessageseditionsRepository extends PgRepository<Messageseditions> implements MessageseditionsRepository {
  constructor() {
    super({
      table: "MESSAGESEDITIONS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IdMessageEdition: colonne("IdMessageEdition"),
        NoTable: colonne("NoTable"),
        NoOrdre: colonne("NoOrdre"),
        NomEtat: colonne("NomEtat"),
        TexteParametre: colonne("TexteParametre"),
        TexteOfficiel: colonne("TexteOfficiel"),
        TexteOfficielON: colonne("TexteOfficielON"),
        TexteofficielModifie: colonne("TexteofficielModifie"),
        IdTypeMessage: colonne("IdTypeMessage"),
        EnFctCritere: colonne("EnFctCritere"),
        IdCritGenRef: colonne("IdCritGenRef"),
      },
      key: { property: "IdMessageEdition", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryMessageseditionsRepository extends InMemoryRepository<Messageseditions> implements MessageseditionsRepository {
  constructor() {
    super("IdMessageEdition");
  }
}
