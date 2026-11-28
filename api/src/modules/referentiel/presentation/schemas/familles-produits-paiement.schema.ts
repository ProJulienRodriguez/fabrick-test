import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour FAMILLES_PRODUITS_PAIEMENT : colonnes connues seulement. */
export const FamillesProduitsPaiementInputSchema = z.object({
  "IDFAMILLES_PRODUITS_PAIEMENT": field.optional(),
  "CODE_FAMILLE": field.optional(),
  "LIBELLE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "NUM_CPT_ADH": field.optional(),
  "NUM_CPT_NADH": field.optional(),
  "SECTION_ANALYTIQUE_ADH": field.optional(),
  "SECTION_ANALYTIQUE_NADH": field.optional(),
});
