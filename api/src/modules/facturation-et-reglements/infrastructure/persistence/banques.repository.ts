import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Banques } from '../../domain/banques';
import type { BanquesRepository } from '../../application/ports/banques.repository';

/** Adaptateur PostgreSQL : table BANQUES de database/schema.sql. */
export class PgBanquesRepository extends PgRepository<Banques> implements BanquesRepository {
  constructor() {
    super({
      table: "BANQUES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDBANQUES: colonne("IDBANQUES"),
        T4RIBBANQ: colonne("T4RIBBANQ"),
        T4RIBGUI: colonne("T4RIBGUI"),
        T4RIBCPTE: colonne("T4RIBCPTE"),
        T4RIBCLE: colonne("T4RIBCLE"),
        T4RIBTITU: colonne("T4RIBTITU"),
        T4RIBNOMBANQ: colonne("T4RIBNOMBANQ"),
        T4RIBADRBANQ: colonne("T4RIBADRBANQ"),
        T4RIBNO: colonne("T4RIBNO"),
        T4BICCodeBANQ: colonne("T4BICCodeBANQ"),
        T4BICCodeIsoPays: colonne("T4BICCodeIsoPays"),
        T4BICLocalisation: colonne("T4BICLocalisation"),
        T4BICBranchCode: colonne("T4BICBranchCode"),
        T4IBANCodePays: colonne("T4IBANCodePays"),
        T4IBANCle: colonne("T4IBANCle"),
        T4IBANBBAN: colonne("T4IBANBBAN"),
        T4RUM: colonne("T4RUM"),
        T4RUMDATE: colonne("T4RUMDATE"),
        T4FRST: colonne("T4FRST"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        NUM_CPT: colonne("NUM_CPT"),
        CODE_JOURNAL_CPT: colonne("CODE_JOURNAL_CPT"),
        PREFIXE_CPT: colonne("PREFIXE_CPT"),
        COMPTEUR_CPT: colonne("COMPTEUR_CPT"),
        Ville: colonne("Ville"),
        CodePostal: colonne("CodePostal"),
        IDPAYS: colonne("IDPAYS"),
      },
      key: { property: "IDBANQUES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryBanquesRepository extends InMemoryRepository<Banques> implements BanquesRepository {
  constructor() {
    super("IDBANQUES");
  }
}
