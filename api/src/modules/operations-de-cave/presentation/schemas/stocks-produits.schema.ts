import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour STOCKS_PRODUITS : colonnes connues seulement. */
export const StocksProduitsInputSchema = z.object({
  "IDSTOCKS_PRODUITS": field.optional(),
  "IDPRODUITS": field.optional(),
  "IDSITES_DISTILLERIES": field.optional(),
  "IDSOUS_ENTREPOSITAIRES": field.optional(),
  "QTE": field.optional(),
  "QTE_PIQUETTE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "QTE_ALCOOL": field.optional(),
});
