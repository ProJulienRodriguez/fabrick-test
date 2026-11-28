import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour TEXTE_COURRIER : colonnes connues seulement. */
export const TexteCourrierInputSchema = z.object({
  "IDTEXTE_COURRIER": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "TEXTE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
