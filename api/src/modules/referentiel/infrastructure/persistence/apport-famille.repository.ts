import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ApportFamille } from '../../domain/apport-famille';
import type { ApportFamilleRepository } from '../../application/ports/apport-famille.repository';

/** Adaptateur PostgreSQL : table APPORT_FAMILLE de database/schema.sql. */
export class PgApportFamilleRepository extends PgRepository<ApportFamille> implements ApportFamilleRepository {
  constructor() {
    super({
      table: "APPORT_FAMILLE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDAPPORT_FAMILLE: colonne("IDAPPORT_FAMILLE"),
        CODE: colonne("CODE"),
        LIBELLE: colonne("LIBELLE"),
        CVOL: colonne("CVOL"),
        CDEG: colonne("CDEG"),
        CALC: colonne("CALC"),
        APURATION: colonne("APURATION"),
        ABRUT: colonne("ABRUT"),
        ATARE: colonne("ATARE"),
        ANET: colonne("ANET"),
        AVOL: colonne("AVOL"),
        ADEGRE: colonne("ADEGRE"),
        AALC: colonne("AALC"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
      },
      key: { property: "IDAPPORT_FAMILLE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryApportFamilleRepository extends InMemoryRepository<ApportFamille> implements ApportFamilleRepository {
  constructor() {
    super("IDAPPORT_FAMILLE");
  }
}
