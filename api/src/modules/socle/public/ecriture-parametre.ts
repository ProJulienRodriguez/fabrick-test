import type { ParametresPort } from '../../../core/socle/ports-du-socle';
import { verifierEcritureParametre } from '../domain/rules/parametre-ecriture';

/**
 * Écriture d'un paramètre pour tout module (DEC-13) : le port « paramètres » du cœur, avec les contrôles
 * d'origine [COM-R127] à [COM-R138] du socle (domain/rules/parametre-ecriture.ts) appliqués avant toute écriture.
 */
export function ecrireParametre(parametres: ParametresPort, famille: string, clef: string, valeur: string, login?: string): Promise<void> {
  return parametres.ecrire({ famille, clef, valeur, ...(login === undefined ? {} : { login }) }, verifierEcritureParametre);
}
