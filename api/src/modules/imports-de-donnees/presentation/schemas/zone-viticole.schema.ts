import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour ZONE_VITICOLE : colonnes connues seulement. */
export const ZoneViticoleInputSchema = z.object({
  "IDZONE_VITICOLE": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "IDZONEPRODOUANE": field.optional(),
});
