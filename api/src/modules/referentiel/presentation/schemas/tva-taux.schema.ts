import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour TVA_TAUX : colonnes connues seulement. */
export const TvaTauxInputSchema = z.object({
  "IDTVA_TAUX": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "TAUX": field.optional(),
  "NUM_CPT": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
