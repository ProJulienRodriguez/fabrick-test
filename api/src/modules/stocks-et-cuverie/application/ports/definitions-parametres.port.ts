import type { FamilleEtClef } from '../../domain/rules/definition-parametre';

/**
 * Famille et clé de la définition désignée par une ligne de SYS_PARAMS_VALEURS (SYS_PARAMS_DEFINITIONS, table du
 * socle, DEC-13) : elles nomment le paramètre écrit, pour appliquer les contrôles d'écriture du socle.
 * Provisoire : lecture sur la base (DEC-04), à remplacer par une lecture exposée par le socle (question au lead back).
 */
export abstract class DefinitionsParametresPort {
  /**
   * Faux sans base (démarrage et tests de bout en bout en mémoire, jamais en production) : aucune définition ni aucun
   * contrôle du socle n'est alors disponible (port « paramètres » non branché).
   */
  abstract readonly lisibles: boolean;
  abstract familleEtClef(idDefinition: number): Promise<FamilleEtClef | undefined>;
}
