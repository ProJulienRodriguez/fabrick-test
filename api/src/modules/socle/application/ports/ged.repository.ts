import { Repository } from '../../../../core/persistence/repository';
import type { GedAutorisationUtilisateur, GedCircuit, GedDoc, GedObjet } from '../../domain/ged-circuit';

/** Port de persistance des étapes du circuit (GED_CIRCUIT). */
export abstract class GedCircuitRepository extends Repository<GedCircuit> {}

/** Port de persistance des objets suivis (GED_OBJET). */
export abstract class GedObjetRepository extends Repository<GedObjet> {}

/** Port de persistance des documents attachés (GED_DOC). */
export abstract class GedDocRepository extends Repository<GedDoc> {}

/** Port de lecture des autorisations du circuit (GED_AUTORISATION_UTILISATEUR, écrites par Paramétrage des utilisateurs). */
export abstract class GedAutorisationUtilisateurRepository extends Repository<GedAutorisationUtilisateur> {}
