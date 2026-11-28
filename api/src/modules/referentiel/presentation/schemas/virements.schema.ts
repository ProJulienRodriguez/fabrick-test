import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour VIREMENTS : colonnes connues seulement. */
export const VirementsInputSchema = z.object({
  "IDVIREMENTS": field.optional(),
  "DATE_VIREMENT": field.optional(),
  "IDBANQUES": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "IDMODE_REGLEMENT": field.optional(),
  "DATE_DU": field.optional(),
  "DATE_AU": field.optional(),
  "TYPE": field.optional(),
  "CAMPAGNE": field.optional(),
  "LIBELLE": field.optional(),
  "IDSITES_DISTILLERIES": field.optional(),
});
