import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour RACINE_COMPTABLE : colonnes connues seulement. */
export const RacineComptableInputSchema = z.object({
  "IDRACINE_COMPTABLE": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "RACINE_COMPTABLE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
