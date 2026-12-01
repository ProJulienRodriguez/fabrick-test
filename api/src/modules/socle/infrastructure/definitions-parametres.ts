import { database } from '../../../core/persistence/database';
import { refusDeLaBase } from '../../../core/persistence/refus-base';
import { DefinitionsParametresPort } from '../application/ports/definitions-parametres.port';

/** Est_Parametre_Valide sur la base : HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef]). */
export class DefinitionsParametresSurBase extends DefinitionsParametresPort {
  async estDefini(famille: string, clef: string): Promise<boolean> {
    try {
      const resultat = await database().query('SELECT 1 FROM "SYS_PARAMS_DEFINITIONS" WHERE "Famille" = $1 AND "Clef" = $2 LIMIT 1', [
        famille,
        clef,
      ]);
      return (resultat.rowCount ?? 0) > 0;
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}

/** Définitions en mémoire (famille, clé) : démarrage sans base et tests. */
export class DefinitionsParametresEnMemoire extends DefinitionsParametresPort {
  private readonly definies: Set<string>;

  constructor(definitions: ReadonlyArray<[famille: string, clef: string]> = []) {
    super();
    this.definies = new Set(definitions.map(([famille, clef]) => `${famille}\u0000${clef}`));
  }

  async estDefini(famille: string, clef: string): Promise<boolean> {
    return this.definies.has(`${famille}\u0000${clef}`);
  }
}
