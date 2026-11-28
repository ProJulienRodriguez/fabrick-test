import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour TYPE_ALCOOL : colonnes connues seulement. */
export const TypeAlcoolInputSchema = z.object({
  "IDTYPE_ALCOOL": field.optional(),
  "CodeTypeAlcool": field.optional(),
  "TypeOnivin": field.optional(),
  "TAVAlcool": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "Colonne_FrAgrimer": field.optional(),
});
