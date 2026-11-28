import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour HISTO_BONIFICATION : colonnes connues seulement. */
export const HistoBonificationInputSchema = z.object({
  "IDHISTO_BONIFICATION": field.optional(),
  "DegreAvant": field.optional(),
  "DegreApres": field.optional(),
  "ALCPAvant": field.optional(),
  "ALCPApres": field.optional(),
  "IDAPPORTS": field.optional(),
  "DateHeureBonif": field.optional(),
  "IDHISTO_BONIFICATION_PRECEDENTE": field.optional(),
  "IDHISTO_BONIFICATION_SUIVANTE": field.optional(),
});
