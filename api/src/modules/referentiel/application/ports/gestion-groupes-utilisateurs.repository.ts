import { Repository } from '../../../../core/persistence/repository';
import type { GestionGroupesUtilisateurs } from '../../domain/gestion-groupes-utilisateurs';

/** Port de persistance des lignes de GESTION_GROUPES_UTILISATEURS : implémenté par l'infrastructure, injecté dans le service. */
export abstract class GestionGroupesUtilisateursRepository extends Repository<GestionGroupesUtilisateurs> {}
