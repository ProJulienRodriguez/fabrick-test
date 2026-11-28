import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { OperationsEntetesSupprimees } from '../../domain/operations-entetes-supprimees';
import type { OperationsEntetesSupprimeesRepository } from '../../application/ports/operations-entetes-supprimees.repository';

/** Adaptateur PostgreSQL : table OPERATIONS_ENTETES_SUPPRIMEES de database/schema.sql. */
export class PgOperationsEntetesSupprimeesRepository extends PgRepository<OperationsEntetesSupprimees> implements OperationsEntetesSupprimeesRepository {
  constructor() {
    super({
      table: "OPERATIONS_ENTETES_SUPPRIMEES",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDOPERATIONS_ENTETES: colonne("IDOPERATIONS_ENTETES"),
        NUM_OPERATION: colonne("NUM_OPERATION"),
        AAAAMM: colonne("AAAAMM"),
        CAMPAGNE: colonne("CAMPAGNE"),
        DATE_MVT: colonne("DATE_MVT"),
        LIBELLE_OPERATION: colonne("LIBELLE_OPERATION"),
        IDTYPE_OPERATION: colonne("IDTYPE_OPERATION"),
        CODE_TYPE_MOUVEMENT: colonne("CODE_TYPE_MOUVEMENT"),
        IDSITES_DISTILLERIES: colonne("IDSITES_DISTILLERIES"),
        LIBELLE_SITE: colonne("LIBELLE_SITE"),
        NUM_ACCISE_ENTREPOT: colonne("NUM_ACCISE_ENTREPOT"),
        IDSOUS_ENTREPOSITAIRES: colonne("IDSOUS_ENTREPOSITAIRES"),
        LIBELLE_SOUS_ENTREPOSITAIRE: colonne("LIBELLE_SOUS_ENTREPOSITAIRE"),
        NUM_ACCISE_SOUS_ENTREPOSITAIRE: colonne("NUM_ACCISE_SOUS_ENTREPOSITAIRE"),
        IDCOMPTEURS_ALCOOL: colonne("IDCOMPTEURS_ALCOOL"),
        NUM_COMPTEUR: colonne("NUM_COMPTEUR"),
        INDEX_VOLUME_AVANT: colonne("INDEX_VOLUME_AVANT"),
        INDEX_VOLUME_APRES: colonne("INDEX_VOLUME_APRES"),
        INDEX_ALCOOL_AVANT: colonne("INDEX_ALCOOL_AVANT"),
        INDEX_ALCOOL_APRES: colonne("INDEX_ALCOOL_APRES"),
        NUM_TIMBRE: colonne("NUM_TIMBRE"),
        NUM_DOC_ACCOMPAGNEMENT: colonne("NUM_DOC_ACCOMPAGNEMENT"),
        NUM_LAISSEZ_PASSER: colonne("NUM_LAISSEZ_PASSER"),
        IDFOURNISSEURS: colonne("IDFOURNISSEURS"),
        RAISON_SOCIALE_FOURNISSEUR: colonne("RAISON_SOCIALE_FOURNISSEUR"),
        IDSITES_DISTILLERIES_EXTERNE: colonne("IDSITES_DISTILLERIES_EXTERNE"),
        LIBELLE_SITE_EXTERNE: colonne("LIBELLE_SITE_EXTERNE"),
        NUM_ACCISE_SITE_EXTERNE: colonne("NUM_ACCISE_SITE_EXTERNE"),
        IDSOUS_ENTREPOSITAIRES_EXTERNE: colonne("IDSOUS_ENTREPOSITAIRES_EXTERNE"),
        LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE: colonne("LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE"),
        NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE: colonne("NUM_ACCISE_SOUS_ENTREPOSITAIRE_EXTERNE"),
        IDTYPE_SORTIE: colonne("IDTYPE_SORTIE"),
        CODE_TYPE_SORTIE: colonne("CODE_TYPE_SORTIE"),
        IDTYPE_REGIE: colonne("IDTYPE_REGIE"),
        CODE_TYPE_REGIE: colonne("CODE_TYPE_REGIE"),
        IDCLIENTS: colonne("IDCLIENTS"),
        RAISON_SOCIALE_CLIENT: colonne("RAISON_SOCIALE_CLIENT"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        IDTRANSPORTEURS: colonne("IDTRANSPORTEURS"),
        RAISON_SOCIALE_TRANSPORTEUR: colonne("RAISON_SOCIALE_TRANSPORTEUR"),
        IMMATRICULATION: colonne("IMMATRICULATION"),
        PARCOURS: colonne("PARCOURS"),
        NUM_PLOMB: colonne("NUM_PLOMB"),
        DELAI_HEURES: colonne("DELAI_HEURES"),
        DELAI_JOURS: colonne("DELAI_JOURS"),
        HEURE_DEPART: colonne("HEURE_DEPART"),
        POINT_SORTIE_CEE: colonne("POINT_SORTIE_CEE"),
        TRANSPORT_COMMENTAIRE: colonne("TRANSPORT_COMMENTAIRE"),
        NUM_FACTURE: colonne("NUM_FACTURE"),
        DCANOOR: colonne("DCANOOR"),
        DCADATE: colonne("DCADATE"),
        DATE_DEBUT: colonne("DATE_DEBUT"),
        IDDESTINATAIRE: colonne("IDDESTINATAIRE"),
        RAISON_SOCIALE_DESTINATAIRE: colonne("RAISON_SOCIALE_DESTINATAIRE"),
      },
      key: { property: "IDOPERATIONS_ENTETES", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryOperationsEntetesSupprimeesRepository extends InMemoryRepository<OperationsEntetesSupprimees> implements OperationsEntetesSupprimeesRepository {
  constructor() {
    super("IDOPERATIONS_ENTETES");
  }
}
