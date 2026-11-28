import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { PrefacturesEntetes } from '../../domain/prefactures-entetes';
import type { PrefacturesEntetesRepository } from '../../application/ports/prefactures-entetes.repository';

/** Adaptateur PostgreSQL : table PREFACTURES_ENTETES de database/schema.sql. */
export class PgPrefacturesEntetesRepository extends PgRepository<PrefacturesEntetes> implements PrefacturesEntetesRepository {
  constructor() {
    super({
      table: "PREFACTURES_ENTETES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPREFACTURES_ENTETES: colonne("IDPREFACTURES_ENTETES"),
        CAMPAGNE: colonne("CAMPAGNE"),
        NUM_PREFACTURE: colonne("NUM_PREFACTURE"),
        DATE_PREFACTURE: colonne("DATE_PREFACTURE"),
        TYPE: colonne("TYPE"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        CODE_APPORTEUR: colonne("CODE_APPORTEUR"),
        RAISON_SOCIALE: colonne("RAISON_SOCIALE"),
        NOM: colonne("NOM"),
        PRENOM: colonne("PRENOM"),
        ADRESSE1: colonne("ADRESSE1"),
        ADRESSE2: colonne("ADRESSE2"),
        CODEPOSTAL: colonne("CODEPOSTAL"),
        VILLE: colonne("VILLE"),
        TEXTE_ENTETE: colonne("TEXTE_ENTETE"),
        TEXTE_PIED: colonne("TEXTE_PIED"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDCONTRAT: colonne("IDCONTRAT"),
        MONTANT_HT: colonne("MONTANT_HT"),
        MONTANT_TVA: colonne("MONTANT_TVA"),
        MONTANT_TTC: colonne("MONTANT_TTC"),
        IDMODE_REGLEMENT: colonne("IDMODE_REGLEMENT"),
        DATE_REGLEMENT: colonne("DATE_REGLEMENT"),
        ASSUJETTITVA: colonne("ASSUJETTITVA"),
        DESTINATION_GROUPEMENT: colonne("DESTINATION_GROUPEMENT"),
        TITRE: colonne("TITRE"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
      },
      key: { property: "IDPREFACTURES_ENTETES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryPrefacturesEntetesRepository extends InMemoryRepository<PrefacturesEntetes> implements PrefacturesEntetesRepository {
  constructor() {
    super("IDPREFACTURES_ENTETES");
  }
}
