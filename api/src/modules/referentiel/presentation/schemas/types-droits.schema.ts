import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour TYPES_DROITS : colonnes connues seulement. */
export const TypesDroitsInputSchema = z.object({
  "IDTYPES_DROITS": field.optional(),
  "CODE_TYPE_DROIT": field.optional(),
  "LIBELLE": field.optional(),
  "DROIT_CIRCULATION": field.optional(),
  "DROIT_SECU": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
