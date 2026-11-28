import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SV8_VOLUME : colonnes connues seulement. */
export const Sv8VolumeInputSchema = z.object({
  "IDSV8_VOLUME": field.optional(),
  "CAMPAGNE": field.optional(),
  "IDSV8_PRODUIT": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "IDZONE_VITICOLE": field.optional(),
  "HLPRO": field.optional(),
  "TAUX": field.optional(),
  "ALCLIV": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "HLTOTAUX": field.optional(),
});
