import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PRODUITS_DOUANES : colonnes connues seulement. */
export const ProduitsDouanesInputSchema = z.object({
  "IDPRODUITS_DOUANES": field.optional(),
  "CODE_PRODUIT_DOUANE": field.optional(),
  "LIBELLE": field.optional(),
  "ID_CATEGORIE_PRODUIT": field.optional(),
  "CODE_PRODOUANE": field.optional(),
  "IDTYPES_DROITS": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "IDFAMILLES_PRODUITS_DOUANES": field.optional(),
  "DEGRE": field.optional(),
});
