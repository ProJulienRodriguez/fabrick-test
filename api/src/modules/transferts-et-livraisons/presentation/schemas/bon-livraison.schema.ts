import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour BON_LIVRAISON : colonnes connues seulement. */
export const BonLivraisonInputSchema = z.object({
  "IDBON_LIVRAISON": field.optional(),
  "CAMPAGNE": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "IDTRANSPORTEURS": field.optional(),
  "IDPRODUITS": field.optional(),
  "IDSITES_DISTILLERIES": field.optional(),
  "QUANTITE": field.optional(),
  "CODEPOSTAL": field.optional(),
  "VILLE": field.optional(),
  "NUM_ENVELOPPE": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "DATE_ENVELOPPE": field.optional(),
});
