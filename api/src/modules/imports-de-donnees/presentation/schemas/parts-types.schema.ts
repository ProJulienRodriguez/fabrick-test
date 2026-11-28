import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PARTS_TYPES : colonnes connues seulement. */
export const PartsTypesInputSchema = z.object({
  "IDPARTS_TYPE": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "PU": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
