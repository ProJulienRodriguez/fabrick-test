import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour VITI_COMMUNES : colonnes connues seulement. */
export const VitiCommunesInputSchema = z.object({
  "IDVITI_COMMUNES": field.optional(),
  "CODE": field.optional(),
  "NOM": field.optional(),
  "ZONE": field.optional(),
  "VITICULTURE": field.optional(),
  "SACI": field.optional(),
  "OBSERVATION": field.optional(),
  "IDVITI_RECETTES_DOUANES": field.optional(),
  "IDVITI_SERVICES": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
