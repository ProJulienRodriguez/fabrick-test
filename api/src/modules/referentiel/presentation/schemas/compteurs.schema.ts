import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour COMPTEURS : colonnes connues seulement. */
export const CompteursInputSchema = z.object({
  "IDCOMPTEURS": field.optional(),
  "COMPTEUR_OPERATION": field.optional(),
  "COMPTEUR_PARTS": field.optional(),
  "COMPTEUR_REPARTITIONS_APPORTS": field.optional(),
  "COMPTEUR_PREFACTURES_COLLECTES": field.optional(),
  "COMPTEUR_PREFACTURES_APPORTS": field.optional(),
  "COMPTEUR_PREFACTURES_MANUELS": field.optional(),
  "COMPTEUR_FACTURES": field.optional(),
  "COMPTEUR_CPT": field.optional(),
  "COMPTEUR_DAE": field.optional(),
  "COMPTEUR_DSAE": field.optional(),
  "COMPTEUR_PREFACTURES_GROUPEMENTS": field.optional(),
});
