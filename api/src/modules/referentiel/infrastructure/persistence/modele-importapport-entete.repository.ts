import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ModeleImportapportEntete } from '../../domain/modele-importapport-entete';
import type { ModeleImportapportEnteteRepository } from '../../application/ports/modele-importapport-entete.repository';

/** Adaptateur PostgreSQL : table MODELE_IMPORTAPPORT_ENTETE de database/schema.sql. */
export class PgModeleImportapportEnteteRepository extends PgRepository<ModeleImportapportEntete> implements ModeleImportapportEnteteRepository {
  constructor() {
    super({
      table: "MODELE_IMPORTAPPORT_ENTETE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDMODELE_IMPORTAPPORT_ENTETE: colonne("IDMODELE_IMPORTAPPORT_ENTETE"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        Format: colonne("Format"),
        DelimiteurASCII: colonne("DelimiteurASCII"),
        FormatDate: colonne("FormatDate"),
        NbLigneEntete: colonne("NbLigneEntete"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        DelimiteurClair: colonne("DelimiteurClair"),
        CoefPoids: colonne("CoefPoids"),
        CoefVolume: colonne("CoefVolume"),
      },
      key: { property: "IDMODELE_IMPORTAPPORT_ENTETE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryModeleImportapportEnteteRepository extends InMemoryRepository<ModeleImportapportEntete> implements ModeleImportapportEnteteRepository {
  constructor() {
    super("IDMODELE_IMPORTAPPORT_ENTETE");
  }
}
