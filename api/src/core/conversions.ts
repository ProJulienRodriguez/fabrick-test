import { z } from 'zod';

/*
 * Conversions communes des valeurs reçues et écrites, décidées une fois pour tous les modules.
 */

/**
 * Lien « aucun » d'une liaison (0, '0', '' ou null, valeur HFSQL d'un lien vide) → NULL en base
 * (decisions-architecture.md ADR-03 : « la cible teste IS NULL et non = 0 », DON §4.3) ; tout autre
 * identifiant inchangé ; `undefined` (rubrique non fournie) reste `undefined`. Relu tel quel : NULL → null.
 */
export function liaisonVersBase(valeur: unknown): unknown {
  return valeur === 0 || valeur === '0' || valeur === '' || valeur === null ? null : valeur;
}

/** Interrupteur de formulaire : true/false, 1/0, '1'/'0', 'true'/'false' → booléen ; null reste null. */
export function interrupteurVersBooleen(valeur: boolean | 0 | 1 | '0' | '1' | 'true' | 'false' | null): boolean | null {
  if (valeur === null) return null;
  return valeur === true || valeur === 1 || valeur === '1' || valeur === 'true';
}

/** Champ Zod d'un interrupteur (booléen, 1/0, "1"/"0", "true"/"false", null) converti en booléen ou null. */
export const champInterrupteur = z
  .union([z.boolean(), z.literal(0), z.literal(1), z.enum(['0', '1', 'true', 'false']), z.null()])
  .transform(interrupteurVersBooleen);

/** Champ Zod d'une liaison (identifiant numérique ou texte) : la valeur « aucun » devient null (voir liaisonVersBase). */
export const champLiaison = z
  .union([z.number(), z.string(), z.null()])
  .transform((valeur) => liaisonVersBase(valeur) as number | string | null);
