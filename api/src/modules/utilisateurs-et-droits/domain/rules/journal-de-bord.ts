import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Ligne de journal de bord › Valider (règle recopiée dans journal-de-bord.service.ts, code de l'écran
 * absent de docs/origine).
 */

export const MESSAGE_ACTION_OBLIGATOIRE = 'Action obligatoire';

/** [PAR-R7] si bCreation ET Libelle_Action = "" → « Action obligatoire » (comparaison exacte, sans SansEspace). */
export function verifierActionObligatoire(creation: boolean, libelleAction: string | null | undefined): void {
  if (creation && (libelleAction ?? '') === '') throw new BusinessError('invalid', MESSAGE_ACTION_OBLIGATOIRE);
}
