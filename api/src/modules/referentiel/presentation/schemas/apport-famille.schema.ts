import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour APPORT_FAMILLE : colonnes connues seulement. */
export const ApportFamilleInputSchema = z.object({
  "IDAPPORT_FAMILLE": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "CVOL": field.optional(),
  "CDEG": field.optional(),
  "CALC": field.optional(),
  "APURATION": field.optional(),
  "ABRUT": field.optional(),
  "ATARE": field.optional(),
  "ANET": field.optional(),
  "AVOL": field.optional(),
  "ADEGRE": field.optional(),
  "AALC": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
