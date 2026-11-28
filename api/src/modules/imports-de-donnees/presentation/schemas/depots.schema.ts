import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour DEPOTS : colonnes connues seulement. */
export const DepotsInputSchema = z.object({
  "IDDEPOTS": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "NOMPROPRIETAIRE": field.optional(),
  "GEOLOCALISATION": field.optional(),
  "OBSERVATION": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
