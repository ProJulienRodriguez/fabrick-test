import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour APPORTEURS_CONTACTS : colonnes connues seulement. */
export const ApporteursContactsInputSchema = z.object({
  "IDAPPORTEURS_CONTACTS": field.optional(),
  "IDCONTACTS": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
