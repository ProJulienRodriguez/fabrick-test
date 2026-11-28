import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Apporteurs } from '../../domain/apporteurs';
import type { ApporteursRepository } from '../../application/ports/apporteurs.repository';

/** Adaptateur PostgreSQL : table APPORTEURS de database/schema.sql. */
export class PgApporteursRepository extends PgRepository<Apporteurs> implements ApporteursRepository {
  constructor() {
    super({
      table: "APPORTEURS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDAPPORTEURS: colonne("IDAPPORTEURS"),
        CODE_APPORTEUR: colonne("CODE_APPORTEUR"),
        EST_INACTIF: colonne("EST_INACTIF"),
        RAISON_SOCIALE: colonne("RAISON_SOCIALE"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        IDDISTILLERIE_APPORTEUSE: colonne("IDDISTILLERIE_APPORTEUSE"),
        IDAPPORTEURS_GROUPEMENT: colonne("IDAPPORTEURS_GROUPEMENT"),
        IDTYPE_APPORTEUR: colonne("IDTYPE_APPORTEUR"),
        ADHERENT: colonne("ADHERENT"),
        NOCVI_EVV: colonne("NOCVI_EVV"),
        IDVITI_COMMUNES: colonne("IDVITI_COMMUNES"),
        ASSUJETTITVA: colonne("ASSUJETTITVA"),
        NUM_TVA: colonne("NUM_TVA"),
        NUM_ACCISE: colonne("NUM_ACCISE"),
        NUM_BOUILLEUR: colonne("NUM_BOUILLEUR"),
        NUM_SIRET: colonne("NUM_SIRET"),
        RENTE: colonne("RENTE"),
        DEMITARIF: colonne("DEMITARIF"),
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
        ENVOI_EMAILING: colonne("ENVOI_EMAILING"),
        ADRESSESITE: colonne("ADRESSESITE"),
        DATENAISSANCE: colonne("DATENAISSANCE"),
        IDSECTEUR: colonne("IDSECTEUR"),
        IDRACINE_COMPTABLE: colonne("IDRACINE_COMPTABLE"),
        NUM_CPT: colonne("NUM_CPT"),
        APPORTEUR_MARC: colonne("APPORTEUR_MARC"),
        IDTRANSPORTEURS: colonne("IDTRANSPORTEURS"),
        TRANSPORT_ADHERENT: colonne("TRANSPORT_ADHERENT"),
        IDMODE_REGLEMENT: colonne("IDMODE_REGLEMENT"),
        ENRICHISSEMENT: colonne("ENRICHISSEMENT"),
        DATE_ADHESION: colonne("DATE_ADHESION"),
        DATE_FIN_ENGAGEMENT: colonne("DATE_FIN_ENGAGEMENT"),
        MANDAT: colonne("MANDAT"),
        DATE_MANDAT: colonne("DATE_MANDAT"),
        NUM_MANDAT: colonne("NUM_MANDAT"),
        NOME: colonne("NOME"),
        ADRESSE1E: colonne("ADRESSE1E"),
        ADRESSE2E: colonne("ADRESSE2E"),
        CODEPOSTALE: colonne("CODEPOSTALE"),
        VILLEE: colonne("VILLEE"),
        TELEPHONE1E: colonne("TELEPHONE1E"),
        TELEPHONE2E: colonne("TELEPHONE2E"),
        TELEPHONEPORTABLEE: colonne("TELEPHONEPORTABLEE"),
        TELECOPIEE: colonne("TELECOPIEE"),
        ADRESSEEMAILE: colonne("ADRESSEEMAILE"),
        ENVOI_EMAILINGE: colonne("ENVOI_EMAILINGE"),
        ADRESSESITEE: colonne("ADRESSESITEE"),
        OBSERVATIONS: colonne("OBSERVATIONS"),
        DATE_CREATION: colonne("DATE_CREATION"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDZONE_VITICOLE: colonne("IDZONE_VITICOLE"),
        IDDEPOTS: colonne("IDDEPOTS"),
        IDCOURTIERS: colonne("IDCOURTIERS"),
        REGISTRE_COMMERCE: colonne("REGISTRE_COMMERCE"),
        APPORTEUR_PARTIEL: colonne("APPORTEUR_PARTIEL"),
        APPORTEUR_LIES: colonne("APPORTEUR_LIES"),
        APPORTEUR_HORSGROUPEMENT: colonne("APPORTEUR_HORSGROUPEMENT"),
        ADRESSE_COMMUNICATION: colonne("ADRESSE_COMMUNICATION"),
        LIEU_SERVICE_IMPOTS: colonne("LIEU_SERVICE_IMPOTS"),
        IDPAYS: colonne("IDPAYS"),
        AdresseElectronique: colonne("AdresseElectronique"),
      },
      key: { property: "IDAPPORTEURS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryApporteursRepository extends InMemoryRepository<Apporteurs> implements ApporteursRepository {
  constructor() {
    super("IDAPPORTEURS");
  }
}
