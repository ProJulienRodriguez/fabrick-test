import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour ETAT_FRAGRIMER_PRODUITS : colonnes connues seulement. */
export const EtatFragrimerProduitsInputSchema = z.object({
  "IDETAT_FRAGRIMER_PRODUITS": field.optional(),
  "IDETAT_FRAGRIMER_ENTETE": field.optional(),
  "IDPRODUITS": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
