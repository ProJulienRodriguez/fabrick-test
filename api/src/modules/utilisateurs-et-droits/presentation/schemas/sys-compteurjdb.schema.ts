import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SYS_CompteurJDB : colonnes connues seulement. */
export const SysCompteurJDBInputSchema = z.object({
  "IDSYS_CompteurJDB": field.optional(),
  "Libelle": field.optional(),
});
