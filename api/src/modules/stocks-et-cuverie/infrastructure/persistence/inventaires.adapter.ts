import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { InventairesPort } from '../../application/ports/inventaires.port';
import type { Inventaire } from '../../domain/inventaire';

/**
 * nOperation_Inventaire : valeur 1, reprise de operations-de-cave/domain/rules/types-operation.ts (qui la tire de
 * docs/origine/procedures-6.md l. 781-791, fichier absent de cet espace : non vérifié ici).
 */
export const TYPE_OPERATION_INVENTAIRE = 1;

interface LigneInventaire {
  IDOPERATIONS_ENTETES: number | string;
  LIBELLE_OPERATION: string | null;
}

const versInventaire = (ligne: LigneInventaire): Inventaire => ({
  IDOPERATIONS_ENTETES: Number(ligne.IDOPERATIONS_ENTETES),
  LIBELLE_OPERATION: ligne.LIBELLE_OPERATION,
});

/**
 * Lecture sur la base (DEC-04). Provisoire : à remplacer par la surface public/ d'operations-de-cave, propriétaire
 * d'OPERATIONS_ENTETES (DEC-32), quand elle existera.
 */
export class InventairesSurBase extends InventairesPort {
  async lister(): Promise<Inventaire[]> {
    try {
      const resultat = await executant().query<LigneInventaire>(
        'SELECT "IDOPERATIONS_ENTETES", "LIBELLE_OPERATION" FROM "OPERATIONS_ENTETES" WHERE "IDTYPE_OPERATION" = $1 ORDER BY "IDOPERATIONS_ENTETES"',
        [TYPE_OPERATION_INVENTAIRE],
      );
      return resultat.rows.map(versInventaire);
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }

  async trouver(idOperationsEntetes: number): Promise<Inventaire | undefined> {
    try {
      const resultat = await executant().query<LigneInventaire>(
        'SELECT "IDOPERATIONS_ENTETES", "LIBELLE_OPERATION" FROM "OPERATIONS_ENTETES" WHERE "IDTYPE_OPERATION" = $1 AND "IDOPERATIONS_ENTETES" = $2 LIMIT 1',
        [TYPE_OPERATION_INVENTAIRE, idOperationsEntetes],
      );
      const ligne = resultat.rows[0];
      return ligne ? versInventaire(ligne) : undefined;
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}

/** Doublure en mémoire : inventaires fournis dans l'ordre des identifiants (tests) ; aucun sans base. */
export class InventairesEnMemoire extends InventairesPort {
  private readonly inventaires: readonly Inventaire[];

  constructor(inventaires: readonly Inventaire[] = []) {
    super();
    this.inventaires = inventaires;
  }

  async lister(): Promise<Inventaire[]> {
    return [...this.inventaires];
  }

  async trouver(idOperationsEntetes: number): Promise<Inventaire | undefined> {
    return this.inventaires.find((inventaire) => inventaire.IDOPERATIONS_ENTETES === idOperationsEntetes);
  }
}
