import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PARTS_CODEMVT : colonnes connues seulement. */
export const PartsCodemvtInputSchema = z.object({
  "IDPARTS_CODEMVT": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "SENS": field.optional(),
  "CONTREPARTIE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
