import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour BASE_PAIEMENT_COLLECTE : colonnes connues seulement. */
export const BasePaiementCollecteInputSchema = z.object({
  "IDBASE_PAIEMENT_COLLECTE": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "CAMPAGNE": field.optional(),
  "ALCOOL": field.optional(),
  "TARIF": field.optional(),
  "MONTANT": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "IDPREFACTURES_ENTETES": field.optional(),
});
