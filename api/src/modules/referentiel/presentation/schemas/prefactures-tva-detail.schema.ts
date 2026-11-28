import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour PREFACTURES_TVA_DETAIL : colonnes connues seulement. */
export const PrefacturesTvaDetailInputSchema = z.object({
  "IDPREFACTURES_TVA_DETAIL": field.optional(),
  "IDPREFACTURES_ENTETES": field.optional(),
  "MONTANT_HT": field.optional(),
  "IDTVA_TAUX": field.optional(),
  "CODE_TVA_TAUX": field.optional(),
  "TVA_TAUX": field.optional(),
  "MONTANT_TVA": field.optional(),
  "MONTANT_TTC": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
