import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Utilisateur } from '../../domain/utilisateur';
import type { UtilisateurRepository } from '../../application/ports/utilisateur.repository';

/**
 * Adaptateur PostgreSQL : table `Utilisateur` de database/schema.sql (DEC-18 : Login, empreinte du mot de passe
 * dans la colonne d'origine Password, Nom, Prenom, CodeGroupe, Superviseur). Une table absente de la base remonte
 * en 501 explicite (core/persistence/refus-base).
 */
export class PgUtilisateurRepository extends PgRepository<Utilisateur> implements UtilisateurRepository {
  constructor() {
    super({
      table: 'Utilisateur',
      columns: {
        Login: colonne('Login'),
        Empreinte: colonne('Password'),
        Nom: colonne('Nom'),
        Prenom: colonne('Prenom'),
        CodeGroupe: colonne('CodeGroupe'),
        Superviseur: colonne('Superviseur'),
      },
      key: { property: 'Login', generated: false },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryUtilisateurRepository extends InMemoryRepository<Utilisateur> implements UtilisateurRepository {
  constructor() {
    super('Login');
  }
}
