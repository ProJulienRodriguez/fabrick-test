import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour EMAILING_DETAIL : colonnes connues seulement. */
export const EmailingDetailInputSchema = z.object({
  "IDEMAILING_DETAIL": field.optional(),
  "IDEMAILING_ENTETE": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "ADRESSEEMAIL": field.optional(),
  "PIECEJOINTE": field.optional(),
  "ENVOIPARCOURRIER": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "ADRESSEEMAIL2": field.optional(),
  "ADRESSEEMAIL3": field.optional(),
  "STATUTENVOI": field.optional(),
});
