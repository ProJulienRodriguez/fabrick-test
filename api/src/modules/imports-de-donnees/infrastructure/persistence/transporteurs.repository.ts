import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Transporteurs } from '../../domain/transporteurs';
import type { TransporteursRepository } from '../../application/ports/transporteurs.repository';

/** Adaptateur PostgreSQL : table TRANSPORTEURS de database/schema.sql. */
export class PgTransporteursRepository extends PgRepository<Transporteurs> implements TransporteursRepository {
  constructor() {
    super({
      table: "TRANSPORTEURS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDTRANSPORTEURS: colonne("IDTRANSPORTEURS"),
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
        FACTRS: colonne("FACTRS"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        OBSERVATION: colonne("OBSERVATION"),
        PAYS: colonne("PAYS"),
        NUM_TVA: colonne("NUM_TVA"),
      },
      key: { property: "IDTRANSPORTEURS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryTransporteursRepository extends InMemoryRepository<Transporteurs> implements TransporteursRepository {
  constructor() {
    super("IDTRANSPORTEURS");
  }
}
