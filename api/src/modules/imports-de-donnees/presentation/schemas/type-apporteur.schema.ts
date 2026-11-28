import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour TYPE_APPORTEUR : colonnes connues seulement. */
export const TypeApporteurInputSchema = z.object({
  "IDTYPE_APPORTEUR": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "TYPE_TRAITEMENT": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
