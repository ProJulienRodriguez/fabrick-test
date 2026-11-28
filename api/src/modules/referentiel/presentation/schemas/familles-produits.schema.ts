import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour FAMILLES_PRODUITS : colonnes connues seulement. */
export const FamillesProduitsInputSchema = z.object({
  "IDFAMILLES_PRODUITS": field.optional(),
  "CODE_FAMILLE": field.optional(),
  "LIBELLE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
