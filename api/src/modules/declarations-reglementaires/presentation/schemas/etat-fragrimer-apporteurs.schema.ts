import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour ETAT_FRAGRIMER_APPORTEURS : colonnes connues seulement. */
export const EtatFragrimerApporteursInputSchema = z.object({
  "IDETAT_FRAGRIMER_APPORTEURS": field.optional(),
  "IDETAT_FRAGRIMER_ENTETE": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
