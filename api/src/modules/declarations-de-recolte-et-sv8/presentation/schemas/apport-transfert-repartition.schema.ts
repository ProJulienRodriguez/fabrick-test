import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour APPORT_TRANSFERT_REPARTITION : colonnes connues seulement. */
export const ApportTransfertRepartitionInputSchema = z.object({
  "IDAPPORT_TRANSFERT_REPARTITION": field.optional(),
  "POIDSNET": field.optional(),
  "VOLUME": field.optional(),
  "ALCP": field.optional(),
  "IDAPPORT_TRANSFERT": field.optional(),
  "IDAPPORTS": field.optional(),
  "ALCOOLOBTENU": field.optional(),
});
