import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour CUVES : colonnes connues seulement. */
export const CuvesInputSchema = z.object({
  "IDCUVES": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "IDSITES_DISTILLERIES": field.optional(),
  "EST_INACTIF": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
