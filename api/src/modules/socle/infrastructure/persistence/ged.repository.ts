import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { GedAutorisationUtilisateur, GedCircuit, GedDoc, GedObjet } from '../../domain/ged-circuit';
import type {
  GedAutorisationUtilisateurRepository,
  GedCircuitRepository,
  GedDocRepository,
  GedObjetRepository,
} from '../../application/ports/ged.repository';

/*
 * Tables du circuit documentaire, demandées au lead back pour database/schema.sql (noms et colonnes d'origine,
 * relevés dans docs/origine/fi_tab_circuit_doc.md, circuit_fic.md et procedures*.md). Tant qu'elles n'existent
 * pas, le cœur répond 501 « Données indisponibles : la table … n'est pas encore créée dans la base. ».
 */

const LIAISONS_CIRCUIT = [
  'IDObject_ICS',
  'IDTA_SERVICE_ORIGINE',
  'IDTA_RESPONSABLE_ORIGINE',
  'IDTA_SERVICE_DESTINATION',
  'IDTA_RESPONSABLE_DESTINATION',
  'IDDoc',
] as const;

export class PgGedCircuitRepository extends PgRepository<GedCircuit> implements GedCircuitRepository {
  constructor() {
    super({
      table: 'GED_CIRCUIT',
      columns: {
        IDGED_CIRCUIT: colonne('IDGED_CIRCUIT'),
        IDObject_ICS: colonne('IDObject_ICS'),
        NOLIG: colonne('NOLIG'),
        IDTA_SERVICE_ORIGINE: colonne('IDTA_SERVICE_ORIGINE'),
        SERVICE_ORIGINE: colonne('SERVICE_ORIGINE'),
        IDTA_RESPONSABLE_ORIGINE: colonne('IDTA_RESPONSABLE_ORIGINE'),
        RESPONSABLE_ORIGINE: colonne('RESPONSABLE_ORIGINE'),
        DATE_DEMANDE: colonne('DATE_DEMANDE'),
        DELAI: colonne('DELAI'),
        IDTA_SERVICE_DESTINATION: colonne('IDTA_SERVICE_DESTINATION'),
        SERVICE_DESTINATION: colonne('SERVICE_DESTINATION'),
        IDTA_RESPONSABLE_DESTINATION: colonne('IDTA_RESPONSABLE_DESTINATION'),
        RESPONSABLE_DESTINATION: colonne('RESPONSABLE_DESTINATION'),
        DATE_RECEPTION: colonne('DATE_RECEPTION'),
        COMMENTAIRE: colonne('COMMENTAIRE'),
        STATUTS: colonne('STATUTS'),
        IDDoc: colonne('IDDoc'),
      },
      key: { property: 'IDGED_CIRCUIT', generated: true },
      liaisons: LIAISONS_CIRCUIT,
    });
  }
}

export class InMemoryGedCircuitRepository extends InMemoryRepository<GedCircuit> implements GedCircuitRepository {
  constructor() {
    super('IDGED_CIRCUIT', { liaisons: LIAISONS_CIRCUIT });
  }
}

export class PgGedObjetRepository extends PgRepository<GedObjet> implements GedObjetRepository {
  constructor() {
    super({
      table: 'GED_OBJET',
      columns: {
        IDObject_ICS: colonne('IDObject_ICS'),
        fichier: colonne('fichier'),
        Libelle_objet: colonne('Libellé_objet'),
        numero_enr: colonne('numero_enr'),
        Application: colonne('Application'),
        Societe: colonne('Société'),
        Archive: colonne('Archive'),
      },
      key: { property: 'IDObject_ICS', generated: true },
    });
  }
}

export class InMemoryGedObjetRepository extends InMemoryRepository<GedObjet> implements GedObjetRepository {
  constructor() {
    super('IDObject_ICS');
  }
}

export class PgGedDocRepository extends PgRepository<GedDoc> implements GedDocRepository {
  constructor() {
    super({
      table: 'GED_DOC',
      columns: {
        IDDoc: colonne('IDDoc'),
        IDObject_ICS: colonne('IDObject_ICS'),
        nom_doc: colonne('nom_doc'),
        Extension_doc: colonne('Extension_doc'),
        Doc_binaire: colonne('Doc_binaire'),
        Suivi: colonne('Suivi'),
      },
      key: { property: 'IDDoc', generated: true },
      liaisons: ['IDObject_ICS'],
    });
  }
}

export class InMemoryGedDocRepository extends InMemoryRepository<GedDoc> implements GedDocRepository {
  constructor() {
    super('IDDoc', { liaisons: ['IDObject_ICS'] });
  }
}

export class PgGedAutorisationUtilisateurRepository
  extends PgRepository<GedAutorisationUtilisateur>
  implements GedAutorisationUtilisateurRepository
{
  constructor() {
    super({
      table: 'GED_AUTORISATION_UTILISATEUR',
      columns: {
        IDGED_AUTORISATION_UTILISATEUR: colonne('IDGED_AUTORISATION_UTILISATEUR'),
        TYPE_DOCUMENT: colonne('TYPE_DOCUMENT'),
        TYPE_AUTORISATION: colonne('TYPE_AUTORISATION'),
        IDTA_RESPONSABLE: colonne('IDTA_RESPONSABLE'),
        RESPONSABLE: colonne('RESPONSABLE'),
        ACCORD_OBLIGATOIRE: colonne('ACCORD_OBLIGATOIRE'),
      },
      key: { property: 'IDGED_AUTORISATION_UTILISATEUR', generated: true },
    });
  }
}

export class InMemoryGedAutorisationUtilisateurRepository
  extends InMemoryRepository<GedAutorisationUtilisateur>
  implements GedAutorisationUtilisateurRepository
{
  constructor() {
    super('IDGED_AUTORISATION_UTILISATEUR');
  }
}
