import { verifierFamilleEtClefLues, verifierParametreLuDefini } from '../../../core/socle/parametre-lit';
import type { ParametresPort } from '../../../core/socle/ports-du-socle';

/** Composant_Parametres.Parametre_Lit("Parts[Préférences]", "DateDernierArrete") (fiche l. 881). */
export const FAMILLE_PARTS = 'Parts[Préférences]';
export const CLEF_DATE_DERNIER_ARRETE = 'DateDernierArrete';

/**
 * Composant_Parametres.Parametre_Lit(sFamille, sClef) : [COM-R3] [COM-R4] puis [COM-R5] / [COM-R7]
 * (Est_Parametre_Valide) par les contrôles du cœur (core/socle/parametre-lit.ts), puis lecture de la valeur par le
 * port « paramètres » du socle (DEC-13).
 */
export async function lireParametre(parametres: ParametresPort, famille: string, clef: string): Promise<string | undefined> {
  verifierFamilleEtClefLues(famille, clef);
  verifierParametreLuDefini(famille, clef, await parametres.estDefini(famille, clef));
  return parametres.lire(famille, clef);
}
