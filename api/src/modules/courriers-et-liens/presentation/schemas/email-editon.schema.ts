import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour EMAIL_EDITON : colonnes connues seulement. */
export const EmailEditonInputSchema = z.object({
  "IDEMAIL_EDITON": field.optional(),
  "ReferenceEtat": field.optional(),
  "Objetemail": field.optional(),
  "CorpsEmail": field.optional(),
});
