import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PAYS : colonnes connues seulement. */
export const PaysInputSchema = z.object({
  "IDPAYS": field.optional(),
  "Code": field.optional(),
  "Libelle": field.optional(),
  "CodeISO": field.optional(),
});
