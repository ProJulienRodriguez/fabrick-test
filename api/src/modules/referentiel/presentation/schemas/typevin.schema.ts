import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour TYPEVIN : colonnes connues seulement. */
export const TypevinInputSchema = z.object({
  "IDTYPEVIN": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
