import { exigerConfirmation } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';
import type { Feu } from './controle-operation';

/*
 * RAD_VALIDE des écrans d'opération (ex. docs/origine/fen_operation_achat.md l. 120-158) et
 * Gestion_FeuxTricolores.Controle_Feux(bSilencieux = Vrai, bSilencieuxSurOrange = Faux)
 * (docs/origine/procedures-4.md l. 1134-1156).
 */

export const QUESTION_AVERTISSEMENTS = 'Il y a des avertissements.\nValider ?';
export const QUESTION_VALIDATION = "Confirmez-vous la validation de l'opération ?";
/** Code de la confirmation des avertissements (feux orange) : distinct de la confirmation de validation. */
export const CODE_AVERTISSEMENTS = 'avertissements_a_confirmer';

/**
 * [OPE-R67] [OPE-R40] [OPE-R48] [OPE-R62] [OPE-R11] [OPE-R51] [OPE-R2] [OPE-R44] [OPE-R58] [OPE-R33] [OPE-R7]
 * SI PAS FeuxTricolores.Controle_Feux(Vrai, Faux) → reprise de saisie :
 * - un feu rouge bloque (en silence à l'origine : le feu rouge affiché porte le message ; ici le premier message rouge) ;
 * - un feu orange demande « Il y a des avertissements. Valider ? » (OuiNon).
 */
export function exigerFeuxPourValidation(feux: readonly Feu[], avertissementsConfirmes: boolean): void {
  const rouge = feux.find((f) => f.niveau === 2);
  if (rouge) throw new BusinessError('invalid', rouge.message);
  if (feux.length > 0 && !avertissementsConfirmes) throw new BusinessError('conflict', QUESTION_AVERTISSEMENTS, CODE_AVERTISSEMENTS);
}

/**
 * [OPE-R68] [OPE-R41] [OPE-R49] [OPE-R63] [OPE-R12] [OPE-R52] [OPE-R3] [OPE-R45] [OPE-R59] [OPE-R34] [OPE-R8]
 * SI Dialogue("Confirmez-vous la validation de l'opération ?") = 2 → reprise de saisie.
 */
export function exigerConfirmationValidation(confirme: boolean): void {
  exigerConfirmation(confirme, QUESTION_VALIDATION);
}

/** Numéro d'opération : NumériqueVersChaîne(COMPTEURS.COMPTEUR_OPERATION, "09d") (Genere_Num_Operation). */
export function formaterNumeroOperation(compteur: string): string {
  return compteur.padStart(9, '0');
}
