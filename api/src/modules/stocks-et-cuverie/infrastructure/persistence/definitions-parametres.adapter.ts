import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { DefinitionsParametresPort } from '../../application/ports/definitions-parametres.port';
import type { FamilleEtClef } from '../../domain/rules/definition-parametre';

/**
 * Lecture sur la base (DEC-04) de SYS_PARAMS_DEFINITIONS, table du socle (DEC-13). Provisoire : à remplacer par une
 * lecture exposée par le socle (question au lead back).
 */
export class DefinitionsParametresSurBase extends DefinitionsParametresPort {
  readonly lisibles = true;

  async familleEtClef(idDefinition: number): Promise<FamilleEtClef | undefined> {
    try {
      const resultat = await executant().query<{ Famille: string; Clef: string }>(
        'SELECT "Famille", "Clef" FROM "SYS_PARAMS_DEFINITIONS" WHERE "IDSYS_PARAMS_DEFINITIONS" = $1 LIMIT 1',
        [idDefinition],
      );
      const ligne = resultat.rows[0];
      return ligne ? { famille: ligne.Famille, clef: ligne.Clef } : undefined;
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}

/** Doublure en mémoire des tests : définitions fournies (identifiant, famille, clé), lisibles. */
export class DefinitionsParametresEnMemoire extends DefinitionsParametresPort {
  readonly lisibles = true;
  private readonly definitions: Map<number, FamilleEtClef>;

  constructor(definitions: ReadonlyArray<[idDefinition: number, famille: string, clef: string]> = []) {
    super();
    this.definitions = new Map(definitions.map(([id, famille, clef]) => [id, { famille, clef }]));
  }

  async familleEtClef(idDefinition: number): Promise<FamilleEtClef | undefined> {
    return this.definitions.get(idDefinition);
  }
}

/**
 * Sans base (DATABASE_URL absent : démarrage et tests de bout en bout, jamais en production) : SYS_PARAMS_DEFINITIONS
 * n'existe pas et le port « paramètres » du socle n'est pas branché ; les définitions ne sont pas lisibles.
 */
export class DefinitionsParametresSansBase extends DefinitionsParametresPort {
  readonly lisibles = false;

  async familleEtClef(): Promise<FamilleEtClef | undefined> {
    return undefined;
  }
}
