import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PREFACTURES_LIGNES : colonnes connues seulement. */
export const PrefacturesLignesInputSchema = z.object({
  "IDPREFACTURES_LIGNES": field.optional(),
  "IDPREFACTURES_ENTETES": field.optional(),
  "NUM_LIGNE": field.optional(),
  "IDPRODUITS_PAIEMENT": field.optional(),
  "CODE_PRODUITS_PAIEMENT": field.optional(),
  "LIBELLE_PRODUITS_PAIEMENT": field.optional(),
  "QTE": field.optional(),
  "DEGRE": field.optional(),
  "ALCP": field.optional(),
  "PU": field.optional(),
  "PN": field.optional(),
  "IDTVA_TAUX": field.optional(),
  "CODE_TVA_TAUX": field.optional(),
  "TVA_TAUX": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "IDFAMILLES_PRODUITS_PAIEMENT": field.optional(),
});
