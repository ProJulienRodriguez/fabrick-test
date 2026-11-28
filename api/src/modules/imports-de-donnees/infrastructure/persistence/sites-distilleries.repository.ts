import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SitesDistilleries } from '../../domain/sites-distilleries';
import type { SitesDistilleriesRepository } from '../../application/ports/sites-distilleries.repository';

/** Adaptateur PostgreSQL : table SITES_DISTILLERIES de database/schema.sql. */
export class PgSitesDistilleriesRepository extends PgRepository<SitesDistilleries> implements SitesDistilleriesRepository {
  constructor() {
    super({
      table: "SITES_DISTILLERIES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        CODE_SITE: colonne("CODE_SITE"),
        LIBELLE: colonne("LIBELLE"),
        CODE_APPORT: colonne("CODE_APPORT"),
        NOM_SITE: colonne("NOM_SITE"),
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
        CodeFRAgrimer: colonne("CodeFRAgrimer"),
        GRPFRAgrimer: colonne("GRPFRAgrimer"),
        INSE: colonne("INSE"),
        APE: colonne("APE"),
        PPMCVI: colonne("PPMCVI"),
        NUM_ACCISE: colonne("NUM_ACCISE"),
        NUM_TVA: colonne("NUM_TVA"),
        NUM_SIRET: colonne("NUM_SIRET"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDDISTILLERIE_APPORTEUSE: colonne("IDDISTILLERIE_APPORTEUSE"),
        GENERATION_RELOGEMENT_ENTREE: colonne("GENERATION_RELOGEMENT_ENTREE"),
        IDVITI_RECETTES_DOUANES: colonne("IDVITI_RECETTES_DOUANES"),
        Logo: colonne("Logo"),
        IDBANQUES: colonne("IDBANQUES"),
      },
      key: { property: "IDSITES_DISTILLERIES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySitesDistilleriesRepository extends InMemoryRepository<SitesDistilleries> implements SitesDistilleriesRepository {
  constructor() {
    super("IDSITES_DISTILLERIES");
  }
}
