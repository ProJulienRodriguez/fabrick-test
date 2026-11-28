import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour MODELE_IMPORTAPPORT_DETAIL : colonnes connues seulement. */
export const ModeleImportapportDetailInputSchema = z.object({
  "IDMODELE_IMPORTAPPORT_DETAIL": field.optional(),
  "IDMODELE_IMPORTAPPORT_ENTETE": field.optional(),
  "NomChamp": field.optional(),
  "PositionDebut": field.optional(),
  "Longueur": field.optional(),
  "ValeurDefaut": field.optional(),
  "ASaisir": field.optional(),
});
