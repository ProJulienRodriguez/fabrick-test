/*
 * Port « paramètres » côté appelant (lecture d'un paramètre, `Composant_Parametres.Parametre_Lit` de
 * l'origine) : la page ne connaît que ce contrat. La valeur résolue selon la session (utilisateur,
 * campagne, société) sera fournie par la surface publique du lot L19 (consigne de l'équipe) ;
 * en attendant, l'adaptateur provisoire `parametresProvisoires` (parametres-provisoire.ts) le remplit.
 */
import type { LectureParametre } from './logo-du-jour';

export interface ParametresPort {
  /** Valeur du paramètre (famille, clé) et messages d'erreur d'origine à afficher ([COM-R3], [COM-R4], [COM-R5]). */
  lire(famille: string, clef: string): Promise<LectureParametre>;
}
