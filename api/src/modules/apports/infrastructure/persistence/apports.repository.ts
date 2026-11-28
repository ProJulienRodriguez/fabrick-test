import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Apports } from '../../domain/apports';
import type { ApportsRepository } from '../../application/ports/apports.repository';

/** Adaptateur PostgreSQL : table APPORTS de database/schema.sql. */
export class PgApportsRepository extends PgRepository<Apports> implements ApportsRepository {
  constructor() {
    super({
      table: "APPORTS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDAPPORTS: colonne("IDAPPORTS"),
        CAMPAGNE: colonne("CAMPAGNE"),
        NUM_APPORT: colonne("NUM_APPORT"),
        FLAG_FICTIF: colonne("FLAG_FICTIF"),
        IDAPPORT_TYPE: colonne("IDAPPORT_TYPE"),
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        IDCONTRAT: colonne("IDCONTRAT"),
        IDPRODUITS: colonne("IDPRODUITS"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        IDSOUS_ENTREPOSITAIRES: colonne("IDSOUS_ENTREPOSITAIRES"),
        IDOPERATIONS_LIGNES: colonne("IDOPERATIONS_LIGNES"),
        DATE: colonne("DATE"),
        POIDSBRUT: colonne("POIDSBRUT"),
        TARE: colonne("TARE"),
        POIDSNET: colonne("POIDSNET"),
        VOLUME: colonne("VOLUME"),
        DEGRE: colonne("DEGRE"),
        DEGREB: colonne("DEGREB"),
        DEGREA: colonne("DEGREA"),
        ALCP: colonne("ALCP"),
        ALCPB: colonne("ALCPB"),
        IDTRANSPORTEURS: colonne("IDTRANSPORTEURS"),
        TRANSPORT_ADHERENT: colonne("TRANSPORT_ADHERENT"),
        NUM_DOC_ACCOMPAGNEMENT: colonne("NUM_DOC_ACCOMPAGNEMENT"),
        NUEMPD: colonne("NUEMPD"),
        NUEMPA: colonne("NUEMPA"),
        NETRAF: colonne("NETRAF"),
        ALCRAF: colonne("ALCRAF"),
        NETLAF: colonne("NETLAF"),
        ALCLAF: colonne("ALCLAF"),
        FLFACTURE: colonne("FLFACTURE"),
        OBSERVATION: colonne("OBSERVATION"),
        FLAGANALYSE: colonne("FLAGANALYSE"),
        FLAGAPPORTANNULE: colonne("FLAGAPPORTANNULE"),
        NUM_APPORTANNULE: colonne("NUM_APPORTANNULE"),
        DATEANNULATION: colonne("DATEANNULATION"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        TypeMLV: colonne("TypeMLV"),
        POIDSNETM: colonne("POIDSNETM"),
        POIDSNETS: colonne("POIDSNETS"),
        VOLUMEL: colonne("VOLUMEL"),
        VOLUMEV: colonne("VOLUMEV"),
        VOLUMEF: colonne("VOLUMEF"),
        ALCPM: colonne("ALCPM"),
        ALCPL: colonne("ALCPL"),
        ALCPV: colonne("ALCPV"),
        ALCPF: colonne("ALCPF"),
        ALCPS: colonne("ALCPS"),
        IDZONE_VITICOLE: colonne("IDZONE_VITICOLE"),
        IDTYPEVIN: colonne("IDTYPEVIN"),
        NUM_ApportNumerique: colonne("NUM_ApportNumerique"),
        ID_REPARTION: colonne("ID_REPARTION"),
        IDPRODUITS_PAIEMENT: colonne("IDPRODUITS_PAIEMENT"),
        IDPREFACTURES_ENTETES: colonne("IDPREFACTURES_ENTETES"),
        ALCOOLOBTENU: colonne("ALCOOLOBTENU"),
        ALCOOLOBTENUHorsTransport: colonne("ALCOOLOBTENUHorsTransport"),
        BureauAccompagnement: colonne("BureauAccompagnement"),
        FLAGFACTURETRANSPORTEUR: colonne("FLAGFACTURETRANSPORTEUR"),
        NUMFACTURETRANSPORTEUR: colonne("NUMFACTURETRANSPORTEUR"),
        DATEFACTURETRANSPORTEUR: colonne("DATEFACTURETRANSPORTEUR"),
        IDPREFACTURES_ENTETES_GROUPEMENT: colonne("IDPREFACTURES_ENTETES_GROUPEMENT"),
        DEGREALCOOL_OBTENU: colonne("DEGREALCOOL_OBTENU"),
        FLAGCONTRATTERMINE: colonne("FLAGCONTRATTERMINE"),
      },
      key: { property: "IDAPPORTS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryApportsRepository extends InMemoryRepository<Apports> implements ApportsRepository {
  constructor() {
    super("IDAPPORTS");
  }
}
