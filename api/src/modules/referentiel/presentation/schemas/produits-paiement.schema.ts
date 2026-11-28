import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PRODUITS_PAIEMENT : colonnes connues seulement. */
export const ProduitsPaiementInputSchema = z.object({
  "IDPRODUITS_PAIEMENT": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "IDFAMILLES_PRODUITS_PAIEMENT": field.optional(),
  "IDTVA_TAUX": field.optional(),
  "PU": field.optional(),
  "PARAM_QUANTITE": field.optional(),
  "PARAM_DEGRE": field.optional(),
  "PARAM_TYPEALCOOL": field.optional(),
  "PARAM_ALCOOL": field.optional(),
  "PARAM_MONTANT": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "COEFF_CONV_ALCP": field.optional(),
  "DEDUCTIONCOLLECTE": field.optional(),
  "FACTURE_QTE": field.optional(),
  "FACTURE_DEGRE": field.optional(),
  "FACTURE_ALCP": field.optional(),
  "FACTURE_PUHT": field.optional(),
});
