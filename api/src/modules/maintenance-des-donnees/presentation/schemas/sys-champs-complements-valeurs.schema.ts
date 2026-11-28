import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour SYS_CHAMPS_COMPLEMENTS_VALEURS : colonnes connues seulement. */
export const SysChampsComplementsValeursInputSchema = z.object({
  "IDSYS_CHAMPS_COMPLEMENTS_VALEURS": field.optional(),
  "IDSYS_CHAMPS_COMPLEMENTS_DEFINITION": field.optional(),
  "Complement_Numero": field.optional(),
  "Table_Lie": field.optional(),
  "IdEnrLie": field.optional(),
  "Valeur": field.optional(),
  "Campagne": field.optional(),
});
