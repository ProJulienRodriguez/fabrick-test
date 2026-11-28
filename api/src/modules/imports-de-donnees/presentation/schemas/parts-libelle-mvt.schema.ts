import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PARTS_LIBELLE_MVT : colonnes connues seulement. */
export const PartsLibelleMvtInputSchema = z.object({
  "IDPARTS_LIBELLE_MVT": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
