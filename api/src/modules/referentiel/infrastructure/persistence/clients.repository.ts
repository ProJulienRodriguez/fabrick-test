import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Clients } from '../../domain/clients';
import type { ClientsRepository } from '../../application/ports/clients.repository';

/** Adaptateur PostgreSQL : table CLIENTS de database/schema.sql. */
export class PgClientsRepository extends PgRepository<Clients> implements ClientsRepository {
  constructor() {
    super({
      table: "CLIENTS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDCLIENTS: colonne("IDCLIENTS"),
        CODE: colonne("CODE"),
        RAISON_SOCIALE: colonne("RAISON_SOCIALE"),
        NOM: colonne("NOM"),
        PRENOM: colonne("PRENOM"),
        ADRESSE1: colonne("ADRESSE1"),
        ADRESSE2: colonne("ADRESSE2"),
        CODEPOSTAL: colonne("CODEPOSTAL"),
        VILLE: colonne("VILLE"),
        TELEPHONE1: colonne("TELEPHONE1"),
        TELEPHONE2: colonne("TELEPHONE2"),
        TELEPHONEPORTABLE: colonne("TELEPHONEPORTABLE"),
        TELECOPIE: colonne("TELECOPIE"),
        ADRESSEEMAIL: colonne("ADRESSEEMAIL"),
        ADRESSESITE: colonne("ADRESSESITE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        PAYS: colonne("PAYS"),
        NUM_TVA: colonne("NUM_TVA"),
        NUM_ACCISE: colonne("NUM_ACCISE"),
      },
      key: { property: "IDCLIENTS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryClientsRepository extends InMemoryRepository<Clients> implements ClientsRepository {
  constructor() {
    super("IDCLIENTS");
  }
}
