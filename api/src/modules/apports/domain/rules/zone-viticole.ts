import { exigerConfirmation } from '../../../../core/confirmation';
import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Mise à jour de la zone viticole sur les apports (Mise à jour de la zone viticole sur les apports, docs/origine/fen_maj_zoneviticole_apports.md) :
 * controles_champs (l. 160-180) puis RAD_VALIDE (l. 100-117).
 */

/**
 * controles_champs : SI IDZONE_VITICOLE < 1 → feu rouge (niveau 2, non débloquable) « Il faut sélectionner une zone
 * viticole » : le bouton Valider reste grisé. Message d'origine mot pour mot, espace de tête compris.
 */
export const MESSAGE_ZONE_OBLIGATOIRE = ' Il faut sélectionner une zone viticole';

export function verifierZoneSelectionnee(idZoneViticole: number): void {
  if (!(idZoneViticole >= 1)) throw new BusinessError('invalid', MESSAGE_ZONE_OBLIGATOIRE);
}

/** [APP-R7] OuiNon(… + rc + …) <> Oui → RETOUR. */
export const QUESTION_ZONE_VITICOLE =
  'Valider la modification de la zone viticoles sur les tickets sélectionnés ?\nAttention il est préconisé de faire une sauvegarde au préalable.';

export function exigerConfirmationZone(confirme: boolean): void {
  exigerConfirmation(confirme, QUESTION_ZONE_VITICOLE);
}
