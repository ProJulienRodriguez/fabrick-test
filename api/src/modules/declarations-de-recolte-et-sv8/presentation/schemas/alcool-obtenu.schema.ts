import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour ALCOOL_OBTENU : colonnes connues seulement. */
export const AlcoolObtenuInputSchema = z.object({
  "IDALCOOL_OBTENU": field.optional(),
  "IDSITES_DISTILLERIES": field.optional(),
  "TypeMLV": field.optional(),
  "HLAlcoolObtenu": field.optional(),
  "CAMPAGNE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "DegreObtenu": field.optional(),
  "DoitEtreAffecte": field.optional(),
  "DegreObtenuNonarrondi": field.optional(),
});
