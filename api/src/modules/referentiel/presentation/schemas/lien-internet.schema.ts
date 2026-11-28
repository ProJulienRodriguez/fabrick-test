import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour LIEN_INTERNET : colonnes connues seulement. */
export const LienInternetInputSchema = z.object({
  "IDLIEN_INTERNET": field.optional(),
  "IDTypeLien": field.optional(),
  "Libelle_TypeLien": field.optional(),
  "Famille": field.optional(),
  "Designation": field.optional(),
  "Adresse": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
