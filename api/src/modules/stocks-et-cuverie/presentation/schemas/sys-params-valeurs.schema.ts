import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SYS_PARAMS_VALEURS : colonnes connues seulement. */
export const SysParamsValeursInputSchema = z.object({
  "IDSYS_PARAMS_VALEURS": field.optional(),
  "IDSYS_PARAMS_DEFINITIONS": field.optional(),
  "Utilisateurs": field.optional(),
  "Campagne": field.optional(),
  "Valeur": field.optional(),
  "IDSociete": field.optional(),
});
