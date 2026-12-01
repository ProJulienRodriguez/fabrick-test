import { Repository } from '../../../../core/persistence/repository';
import type { Utilisateur } from '../../domain/utilisateur';

/**
 * Port de persistance des comptes utilisateurs (table `Utilisateur`, DEC-18), clé Login.
 * La table n'est pas encore dans database/schema.sql : demandée au lead back (DECISIONS.md, « Au lead back :
 * les tables de comptes et de groupes… »).
 */
export abstract class UtilisateurRepository extends Repository<Utilisateur> {}
