import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { ApportTransfert } from '../../domain/apport-transfert';
import type { ApportTransfertRepository } from '../../application/ports/apport-transfert.repository';

/** Adaptateur PostgreSQL : table APPORT_TRANSFERT de database/schema.sql. */
export class PgApportTransfertRepository extends PgRepository<ApportTransfert> implements ApportTransfertRepository {
  constructor() {
    super({
      table: "APPORT_TRANSFERT",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDAPPORT_TRANSFERT: colonne("IDAPPORT_TRANSFERT"),
        CAMPAGNE: colonne("CAMPAGNE"),
        IDAPPORT_TYPE: colonne("IDAPPORT_TYPE"),
        IDSITES_DISTILLERIES_ORIGINE: colonne("IDSITES_DISTILLERIES_ORIGINE"),
        IDSITES_DISTILLERIES_DESTINATION: colonne("IDSITES_DISTILLERIES_DESTINATION"),
        DATE_MVT: colonne("DATE_MVT"),
        LIBELLE: colonne("LIBELLE"),
        IDPRODUITS: colonne("IDPRODUITS"),
        IDTRANSPORTEURS: colonne("IDTRANSPORTEURS"),
        NUM_TIMBRE: colonne("NUM_TIMBRE"),
        NUM_DOC_ACCOMPAGNEMENT: colonne("NUM_DOC_ACCOMPAGNEMENT"),
        POIDSNET: colonne("POIDSNET"),
        VOLUME: colonne("VOLUME"),
        DEGRE: colonne("DEGRE"),
        OBSERVATION: colonne("OBSERVATION"),
        ALCP: colonne("ALCP"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDVITI_RECETTES_DOUANES: colonne("IDVITI_RECETTES_DOUANES"),
        NUM_TICKET: colonne("NUM_TICKET"),
        DATE_ARRIVEE: colonne("DATE_ARRIVEE"),
        FLAGFACTURETRANSPORTEUR: colonne("FLAGFACTURETRANSPORTEUR"),
        NUMFACTURETRANSPORTEUR: colonne("NUMFACTURETRANSPORTEUR"),
        DATEFACTURETRANSPORTEUR: colonne("DATEFACTURETRANSPORTEUR"),
        IDOPERATIONS_ENTETES_SORTIE: colonne("IDOPERATIONS_ENTETES_SORTIE"),
        IDOPERATIONS_ENTETES_ENTREE: colonne("IDOPERATIONS_ENTETES_ENTREE"),
      },
      key: { property: "IDAPPORT_TRANSFERT", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryApportTransfertRepository extends InMemoryRepository<ApportTransfert> implements ApportTransfertRepository {
  constructor() {
    super("IDAPPORT_TRANSFERT");
  }
}
