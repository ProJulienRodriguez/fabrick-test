import type { SysParamsValeurs } from '../domain/sys-params-valeurs';
import { definitionConnue, valeurEcrite } from '../domain/rules/definition-parametre';
import type { ControleEcritureParametrePort } from './ports/controle-ecriture-parametre.port';
import type { DefinitionsParametresPort } from './ports/definitions-parametres.port';

/**
 * Contrôle d'une ligne de SYS_PARAMS_VALEURS avant écriture : famille et clé de la définition désignée, puis contrôles
 * d'écriture du socle ([COM-R127] à [COM-R138]) sur la valeur. Sans base (dépôt en mémoire, jamais en production), ni
 * les définitions ni le port « paramètres » ne sont branchés : la ligne est écrite sans contrôle (CONTRAT.md).
 */
export async function controlerLigneParametre(
  definitions: DefinitionsParametresPort,
  controle: ControleEcritureParametrePort,
  ligne: Partial<SysParamsValeurs>,
): Promise<void> {
  if (!definitions.lisibles) return;
  const { famille, clef } = definitionConnue(await definitions.familleEtClef(Number(ligne.IDSYS_PARAMS_DEFINITIONS ?? 0)));
  await controle.controler(famille, clef, valeurEcrite(ligne.Valeur));
}
