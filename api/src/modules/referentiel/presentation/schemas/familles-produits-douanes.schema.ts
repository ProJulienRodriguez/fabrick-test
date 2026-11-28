import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour FAMILLES_PRODUITS_DOUANES : colonnes connues seulement. */
export const FamillesProduitsDouanesInputSchema = z.object({
  "IDFAMILLES_PRODUITS_DOUANES": field.optional(),
  "CODE_FAMILLE": field.optional(),
  "LIBELLE": field.optional(),
  "ORDRE_REGIE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
