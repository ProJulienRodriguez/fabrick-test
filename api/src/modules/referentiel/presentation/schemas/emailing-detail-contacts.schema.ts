import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour EMAILING_DETAIL_CONTACTS : colonnes connues seulement. */
export const EmailingDetailContactsInputSchema = z.object({
  "IDEMAILING_DETAIL_CONTACTS": field.optional(),
  "IDCONTACTS": field.optional(),
  "IDEMAILING_DETAIL": field.optional(),
  "ADRESSEEMAIL": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
