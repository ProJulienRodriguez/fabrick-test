import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Groupe } from '../../domain/groupe';
import type { GroupeRepository } from '../../application/ports/groupe.repository';

/**
 * Adaptateur PostgreSQL : table `Groupe` de database/schema.sql (DEC-18 : CodeGroupe, DroitLecture, DroitEcriture,
 * DroitSuppression). Une table absente de la base remonte en 501 explicite (core/persistence/refus-base).
 */
export class PgGroupeRepository extends PgRepository<Groupe> implements GroupeRepository {
  constructor() {
    super({
      table: 'Groupe',
      columns: {
        CodeGroupe: colonne('CodeGroupe'),
        DroitLecture: colonne('DroitLecture'),
        DroitEcriture: colonne('DroitEcriture'),
        DroitSuppression: colonne('DroitSuppression'),
      },
      key: { property: 'CodeGroupe', generated: false },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryGroupeRepository extends InMemoryRepository<Groupe> implements GroupeRepository {
  constructor() {
    super('CodeGroupe');
  }
}
