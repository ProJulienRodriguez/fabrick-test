import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour ETAT_FRAGRIMER_DETAIL : colonnes connues seulement. */
export const EtatFragrimerDetailInputSchema = z.object({
  "IDETAT_FRAGRIMER_DETAIL": field.optional(),
  "IDETAT_FRAGRIMER_ENTETE": field.optional(),
  "IDAPPORTS": field.optional(),
  "VSI": field.optional(),
  "PDSAffecte": field.optional(),
  "VOLAffecte": field.optional(),
  "ALCPAffecte": field.optional(),
  "AlcObtenuAffecte": field.optional(),
  "AlcLivre": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
