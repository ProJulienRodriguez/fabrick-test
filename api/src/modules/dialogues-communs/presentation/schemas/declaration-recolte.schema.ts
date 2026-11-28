import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour DECLARATION_RECOLTE : colonnes connues seulement. */
export const DeclarationRecolteInputSchema = z.object({
  "IDDECLARATION_RECOLTE": field.optional(),
  "CAMPAGNE": field.optional(),
  "IDAPPORTEURS": field.optional(),
  "VOLUME": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
  "SURFACE": field.optional(),
  "ALCOOL_EN_FRANCHISE": field.optional(),
  "RENDEMENT_KG_HL": field.optional(),
  "VOLUME_LIES": field.optional(),
  "ALCOOL_APPORTE_AILLEURS": field.optional(),
  "DEGRE": field.optional(),
});
