import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour EXPORTS_COMPTABLES : colonnes connues seulement. */
export const ExportsComptablesInputSchema = z.object({
  "IDEXPORTS_COMPTABLES": field.optional(),
  "DATE_EXPORT": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "GENERATION_FACTURATION": field.optional(),
  "GENERATION_REGLEMENT": field.optional(),
  "CAMPAGNE": field.optional(),
  "TYPE": field.optional(),
  "DATE_DU": field.optional(),
  "DATE_AU": field.optional(),
  "FACTURE_DISTILLERIE": field.optional(),
  "FACTURE_GROUPEMENT": field.optional(),
  "LIBELLE_COMPTABLE": field.optional(),
  "LIBELLE": field.optional(),
});
