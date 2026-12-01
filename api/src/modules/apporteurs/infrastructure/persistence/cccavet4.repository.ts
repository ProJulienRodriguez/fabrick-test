import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Cccavet4 } from '../../domain/cccavet4';
import type { Cccavet4Repository } from '../../application/ports/cccavet4.repository';

/** Liaisons « lien vide HFSQL (0) → NULL » de CCCAVET4 dans database/schema.sql. */
const LIAISONS_CCCAVET4 = ["IDAPPORTEURS", "IDPAYS"] as const;

/** Adaptateur PostgreSQL : table CCCAVET4 de database/schema.sql. */
export class PgCccavet4Repository extends PgRepository<Cccavet4> implements Cccavet4Repository {
  constructor() {
    super({
      table: "CCCAVET4",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDCCCAVET4: colonne("IDCCCAVET4"),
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
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        CodePostal: colonne("CodePostal"),
        Ville: colonne("Ville"),
        IDPAYS: colonne("IDPAYS"),
        AdresseSpecifique: colonne("AdresseSpecifique"),
      },
      key: { property: "IDCCCAVET4", generated: true },
      liaisons: LIAISONS_CCCAVET4,
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryCccavet4Repository extends InMemoryRepository<Cccavet4> implements Cccavet4Repository {
  constructor() {
    super("IDCCCAVET4", { liaisons: LIAISONS_CCCAVET4 });
  }
}
