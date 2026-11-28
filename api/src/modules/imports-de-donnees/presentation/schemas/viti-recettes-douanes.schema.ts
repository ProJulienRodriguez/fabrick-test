import { z } from 'zod';

/** Valeur saisie : texte (formulaire), nombre, booléen ou vide ; convertie par la base. */
const field = z.union([z.string(), z.number(), z.boolean(), z.null()]);

/** Corps reçu pour VITI_RECETTES_DOUANES : colonnes connues seulement. */
export const VitiRecettesDouanesInputSchema = z.object({
  "IDVITI_RECETTES_DOUANES": field.optional(),
  "CODE": field.optional(),
  "LIBELLE": field.optional(),
  "ADRESSE1": field.optional(),
  "ADRESSE2": field.optional(),
  "CODEPOSTAL": field.optional(),
  "VILLE": field.optional(),
  "TELEPHONE1": field.optional(),
  "TELEPHONE2": field.optional(),
  "TELEPHONEPORTABLE": field.optional(),
  "TELECOPIE": field.optional(),
  "ADRESSEEMAIL": field.optional(),
  "DATEHEURE_MODIFICATION": field.optional(),
});
