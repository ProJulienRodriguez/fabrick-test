import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour CAMPAGNES : colonnes connues seulement. */
export const CampagnesInputSchema = z.object({
  "IDCAMPAGNES": field.optional(),
  "CAMPAGNE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
