import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour NOMENCLATURE_CEE : colonnes connues seulement. */
export const NomenclatureCeeInputSchema = z.object({
  "IDNOMENCLATURE_CEE": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "CODE_STAT_REGION": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
