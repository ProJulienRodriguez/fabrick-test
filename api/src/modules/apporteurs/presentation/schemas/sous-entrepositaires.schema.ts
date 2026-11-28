import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SOUS_ENTREPOSITAIRES : colonnes connues seulement. */
export const SousEntrepositairesInputSchema = z.object({
  "IDSOUS_ENTREPOSITAIRES": field.optional(),
  "IDSITES_DISTILLERIES": field.optional(),
  "CODE_SOUS_ENTREPOSITAIRE": field.optional(),
  "LIBELLE": field.optional(),
  "NUM_ACCISE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "CodeFRAgrimer": field.optional(),
});
