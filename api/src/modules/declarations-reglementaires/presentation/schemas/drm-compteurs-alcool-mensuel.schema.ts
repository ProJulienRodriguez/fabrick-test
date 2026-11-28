import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour DRM_COMPTEURS_ALCOOL_MENSUEL : colonnes connues seulement. */
export const DrmCompteursAlcoolMensuelInputSchema = z.object({
  "IDSITES_DISTILLERIES": field.optional(),
  "IDCOMPTEURS_ALCOOL": field.optional(),
  "NUM_COMPTEUR": field.optional(),
  "AAAAMM": field.optional(),
  "INDEX_VOLUME": field.optional(),
  "INDEX_ALCOOL": field.optional(),
});
