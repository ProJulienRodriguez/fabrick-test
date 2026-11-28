import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SV8_ZONE_VITICOLE_PRODUIT : colonnes connues seulement. */
export const Sv8ZoneViticoleProduitInputSchema = z.object({
  "IDSV8_PRODUIT": field.optional(),
  "IDZONE_VITICOLE": field.optional(),
  "TAUX": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
