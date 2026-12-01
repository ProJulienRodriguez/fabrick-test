import { Repository } from '../../../../core/persistence/repository';
import type { Groupe } from '../../domain/groupe';

/**
 * Port de persistance des groupes d'utilisateurs (table `Groupe`, DEC-18), clé CodeGroupe.
 * La table n'est pas encore dans database/schema.sql : demandée au lead back (DECISIONS.md, « Au lead back :
 * les tables de comptes et de groupes… »).
 */
export abstract class GroupeRepository extends Repository<Groupe> {}
