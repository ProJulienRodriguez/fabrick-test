import type { ParametresPort } from '../../../core/socle/ports-du-socle';
import { verifierParametreLisible } from '../domain/rules/parametre-lu';

/**
 * Composant_Parametres.Parametre_Lit(sFamille, sClef) : [COM-R3] [COM-R4] [COM-R5] puis lecture de la valeur
 * par le port « paramètres » du socle (DEC-13) : sur la base, Parametre_Lit (ParametresSurBase) ; sans base, ou pour
 * un cas que le socle ne traduit pas, le port répond 501 (MESSAGE_PARAMETRES_NON_BRANCHES, core/socle/ports-du-socle.ts).
 */
export async function lireParametre(parametres: ParametresPort, famille: string, clef: string): Promise<string | undefined> {
  verifierParametreLisible(famille, clef, await parametres.estDefini(famille, clef));
  return parametres.lire(famille, clef);
}
