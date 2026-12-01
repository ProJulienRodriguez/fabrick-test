import { BusinessError } from './errors/business-error';

/*
 * Contrôle de version par enregistrement (DEC-26) : une écriture porte la version lue ; si
 * l'enregistrement a changé depuis, elle est refusée en conflit (409). Message de la cible, absent
 * de l'origine (le contrôle de concurrence HFSQL n'est pas décrit dans les documents).
 */
export const MESSAGE_VERSION_PERIMEE =
  "L'enregistrement a été modifié par ailleurs depuis sa lecture : relisez-le avant de l'enregistrer.";

/** Refuse (409) si la version transmise diffère de la version enregistrée ; version non transmise : pas de contrôle. */
export function verifierVersion(transmise: string | number | undefined, enregistree: string | number | null | undefined): void {
  if (transmise === undefined) return;
  if (String(transmise) !== String(enregistree ?? '')) throw new BusinessError('conflict', MESSAGE_VERSION_PERIMEE);
}
