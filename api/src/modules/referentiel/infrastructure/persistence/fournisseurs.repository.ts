import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Fournisseurs } from '../../domain/fournisseurs';
import type { FournisseursRepository } from '../../application/ports/fournisseurs.repository';

/** Adaptateur PostgreSQL : table FOURNISSEURS de database/schema.sql. */
export class PgFournisseursRepository extends PgRepository<Fournisseurs> implements FournisseursRepository {
  constructor() {
    super({
      table: "FOURNISSEURS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDFOURNISSEURS: colonne("IDFOURNISSEURS"),
        CODE_FOURNISSEUR: colonne("CODE_FOURNISSEUR"),
        RAISON_SOCIALE: colonne("RAISON_SOCIALE"),
        NOM: colonne("NOM"),
        PRENOM: colonne("PRENOM"),
        ADRESSE1: colonne("ADRESSE1"),
        ADRESSE2: colonne("ADRESSE2"),
        CODEPOSTAL: colonne("CODEPOSTAL"),
        VILLE: colonne("VILLE"),
        TELEPHONE1: colonne("TELEPHONE1"),
        TELEPHONE2: colonne("TELEPHONE2"),
        TELEPHONEPORTABLEE: colonne("TELEPHONEPORTABLEE"),
        TELECOPIEE: colonne("TELECOPIEE"),
        ADRESSEEMAIL: colonne("ADRESSEEMAIL"),
        ADRESSESITE: colonne("ADRESSESITE"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDFOURNISSEURS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryFournisseursRepository extends InMemoryRepository<Fournisseurs> implements FournisseursRepository {
  constructor() {
    super("IDFOURNISSEURS");
  }
}
