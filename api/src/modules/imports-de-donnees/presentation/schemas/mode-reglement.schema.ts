import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour MODE_REGLEMENT : colonnes connues seulement. */
export const ModeReglementInputSchema = z.object({
  "IDMODE_REGLEMENT": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "CODE_GC": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
