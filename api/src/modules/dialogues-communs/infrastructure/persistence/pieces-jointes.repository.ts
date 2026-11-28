import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { PiecesJointes } from '../../domain/pieces-jointes';
import type { PiecesJointesRepository } from '../../application/ports/pieces-jointes.repository';

/** Adaptateur PostgreSQL : table Pieces_Jointes de database/schema.sql. */
export class PgPiecesJointesRepository extends PgRepository<PiecesJointes> implements PiecesJointesRepository {
  constructor() {
    super({
      table: "Pieces_Jointes",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDPieces_Jointes: colonne("IDPieces_Jointes"),
        Table_Liee: colonne("Table_Liee"),
        IDEnreg_Liee: colonne("IDEnreg_Liee"),
        Chemin_Partiel: colonne("Chemin_Partiel"),
        Nom_Fichier: colonne("Nom_Fichier"),
        DateMaj: colonne("DateMaj"),
        Operateur: colonne("Operateur"),
      },
      key: { property: "IDPieces_Jointes", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryPiecesJointesRepository extends InMemoryRepository<PiecesJointes> implements PiecesJointesRepository {
  constructor() {
    super("IDPieces_Jointes");
  }
}
