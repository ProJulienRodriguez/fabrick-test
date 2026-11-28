import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour COMPTEURS_ALCOOL : colonnes connues seulement. */
export const CompteursAlcoolInputSchema = z.object({
  "IDCOMPTEURS_ALCOOL": field.optional(),
  "IDSITES_DISTILLERIES": field.optional(),
  "NUM_COMPTEUR": field.optional(),
  "INDEX_VOLUME": field.optional(),
  "INDEX_ALCOOL": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "PRCT_FREINTE": field.optional(),
});
