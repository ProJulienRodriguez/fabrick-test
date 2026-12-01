import { BusinessError } from '../../../../core/errors/business-error';
import type { PartsHistoriqueMvt } from '../parts-historique-mvt';
import { estContrepartie, estValide } from './saisie-mouvement';

/*
 * Suppression de mouvements de parts : BDD.Controle_Avant_Modifications(PARTS_HISTORIQUE_MVT, sFiltre, 3)
 * (docs/origine/procedures.md l. 59-74), appelée par la liste (Liste de l'historique des parts sociales.Supprimer) et par la
 * fiche apporteur (« Enlever », « Supprimer »), après la question de confirmation.
 */

/** [APP2-R40] OuiNon("Supprimer ce mouvement de part sociale ?") (Fiche Apporteur › Enlever / Supprimer). */
export const QUESTION_SUPPRESSION = 'Supprimer ce mouvement de part sociale ?';

/** Liste de l'historique des parts sociales.Supprimer (l. 578) : Dialogue("%1", sMessage, "Supprimer"). */
export const QUESTION_SUPPRESSION_LISTE = 'Confirmez vous la suppression des lignes sélectionnées ?';
/** Liste de l'historique des parts sociales.Supprimer (l. 590) : Erreur(…). */
export const MESSAGE_AUCUNE_LIGNE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Liste de l'historique des parts sociales.Supprimer l. 40 : SI TableSelectOccurrence(sTable) = 0 → « Aucune ligne sélectionnée dans la liste en cours ». */
export function verifierSelectionNonVide(nombre: number): void {
  if (nombre === 0) throw new BusinessError('invalid', MESSAGE_AUCUNE_LIGNE);
}

/** Info(message, "Suppression impossible") : deux paramètres d'Info, affichés sur deux lignes. */
export const MESSAGE_CONTREPARTIE = 'La sélection possède des mouvements de contrepartie\nSuppression impossible';
export const MESSAGE_VALIDES = 'La sélection possède des mouvements validés\nSuppression impossible';

/**
 * [COM-R37] SI la sélection contient un mouvement de contrepartie (RIGHT(NUM_ORDRE,1)='2') → « La sélection possède des
 * mouvements de contrepartie / Suppression impossible ».
 * [COM-R38] SINON, SI elle contient un mouvement validé (MOUVEMENT_VALIDE=1) → « La sélection possède des mouvements
 * validés / Suppression impossible ». Rien n'est supprimé.
 */
export function verifierSelectionSupprimable(selection: ReadonlyArray<Partial<PartsHistoriqueMvt>>): void {
  if (selection.some(estContrepartie)) throw new BusinessError('invalid', MESSAGE_CONTREPARTIE);
  if (selection.some(estValide)) throw new BusinessError('invalid', MESSAGE_VALIDES);
}
