import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour ZCODESPOSTAUX : colonnes connues seulement. */
export const ZcodespostauxInputSchema = z.object({
  "IDZCODESPOSTAUX": field.optional(),
  "CodePostal": field.optional(),
  "Ville": field.optional(),
  "Departement": field.optional(),
  "Region": field.optional(),
  "Commune": field.optional(),
  "Arrondissement": field.optional(),
  "Canton": field.optional(),
  "ChefLieu": field.optional(),
  "CDC": field.optional(),
  "FlagCommune": field.optional(),
});
